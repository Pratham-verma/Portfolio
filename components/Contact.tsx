"use client";

import { useRef, useState } from "react";
import { emailjs as cfg, profile } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error" | "wait";

/*
 * Security notes
 * - The EmailJS public key, service and template ids are public by design (they ship to every
 *   browser). The real limits live in the EmailJS dashboard: allowed origins, rate limit,
 *   reCAPTCHA. The checks below stop casual bots and accidental floods, not a determined attacker.
 * - Inputs are trimmed, length-capped and stripped of control / invisible / bidi characters;
 *   name and email are single-line, so they cannot add headers or fake lines in the mail.
 * - Nothing typed here is stored in the browser; it only goes to EmailJS over HTTPS.
 */
// control chars (except tab/newline in the message), zero-width, bidi overrides
const INVISIBLE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g;
const oneLine = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").replace(INVISIBLE, "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);
const multiLine = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").replace(INVISIBLE, "").replace(/\r\n?/g, "\n").trim().slice(0, max);
const EMAIL = /^[^\s@<>()",;:]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

const MIN_FILL_MS = 3000; // humans take longer than this to write a message
const COOLDOWN_MS = 60_000; // one message a minute
const MAX_PER_SESSION = 3;
const SENT_KEY = "contact-sent"; // timestamps only, never the message

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const startedAt = useRef(0);
  const sending = useRef(false);

  const sentTimes = (): number[] => {
    try {
      const v = JSON.parse(sessionStorage.getItem(SENT_KEY) ?? "[]");
      return Array.isArray(v) ? v.filter((n) => typeof n === "number") : [];
    } catch {
      return [];
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const fake = () => {
      // bots get a quiet "sent" and nothing is delivered
      form.reset();
      setStatus("sent");
      window.setTimeout(() => setStatus("idle"), 4000);
    };

    // honeypot: a field people never see; trap: filled in faster than a person could
    if (String(data.get("website") ?? "") !== "") return fake();
    if (!startedAt.current || Date.now() - startedAt.current < MIN_FILL_MS) return fake();

    const name = oneLine(data.get("name"), 120);
    const email = oneLine(data.get("email"), 200);
    const message = multiLine(data.get("message"), 4000);
    if (!name || !message) return setProblem("Please add your name and a message.");
    if (!EMAIL.test(email)) return setProblem("That email doesn't look right.");
    setProblem("");

    const times = sentTimes();
    const now = Date.now();
    if (times.length >= MAX_PER_SESSION || (times.length && now - times[times.length - 1] < COOLDOWN_MS)) {
      setStatus("wait");
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        cfg.serviceId,
        cfg.templateId,
        { name, email, message },
        { publicKey: cfg.publicKey, limitRate: { id: "contact", throttle: COOLDOWN_MS } }
      );
      try {
        sessionStorage.setItem(SENT_KEY, JSON.stringify([...times, now].slice(-MAX_PER_SESSION)));
      } catch {}
      form.reset();
      startedAt.current = Date.now();
      setStatus("sent");
      window.setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  };

  const label = { idle: "Send it securely →", sending: "Sending…", sent: "Delivered ✓ talk soon!", error: "Hmm, retry?", wait: "Got it, give me a minute ✋" }[status];

  return (
    <section className="section contact" id="contact">
      <div className="contact__intro" data-reveal>
        <p className="eyebrow">08 · say hi</p>
        <h2 className="contact__title">
          Let&apos;s make the internet <em>a little safer</em>, together.
        </h2>
        <p className="section__lede">
          Hiring, a security review, a talk at your event, or just want to nerd out about bugs? My inbox is open.
        </p>
        <div className="contact__socials">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
            LinkedIn ↗
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
            GitHub ↗
          </a>
          <a href={profile.links.medium} target="_blank" rel="noreferrer" className="btn btn--ghost">
            Medium ↗
          </a>
        </div>
      </div>

      <form
        className="form"
        onSubmit={onSubmit}
        onFocus={() => (startedAt.current ||= Date.now())}
        data-reveal
      >
        <div className="form__head">
          <span>
            <span className="live-dot" /> secure channel open
          </span>
        </div>
        {/* honeypot: hidden from people and screen readers, bots fill it in */}
        <div className="form__hp" aria-hidden="true">
          <label>
            website
            <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
        <label>
          <span>your name</span>
          <input name="name" required maxLength={120} placeholder="Ada Lovelace" autoComplete="name" />
        </label>
        <label>
          <span>your email</span>
          <input name="email" type="email" required maxLength={200} placeholder="ada@example.com" autoComplete="email" />
        </label>
        <label>
          <span>message</span>
          <textarea name="message" required maxLength={4000} rows={5} placeholder="Hey Pratham, I'd love to…" />
        </label>
        <button className="btn btn--primary form__send" disabled={status === "sending"} type="submit">
          {label}
        </button>
        {problem && (
          <p className="form__err" role="alert">
            {problem}
          </p>
        )}
        {status === "wait" && (
          <p className="form__err" role="status">
            Your message already reached me. To keep spam out, the form allows one message a minute. LinkedIn works too.
          </p>
        )}
        {status === "error" && (
          <p className="form__err" role="alert">
            The message didn&apos;t go through. Please retry, or reach me on LinkedIn.
          </p>
        )}
      </form>
    </section>
  );
}
