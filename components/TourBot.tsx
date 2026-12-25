"use client";

import { useEffect, useRef, useState } from "react";
import Character from "./Character";

const Face = () => (
  <span className="tour__face" aria-hidden>
    <Character eye={{ x: 0, y: 0 }} happy laptop={false} className="tour__face-svg" />
  </span>
);

type Msg = { from: "bot" | "me"; text: string; go?: { id: string; label: string } };

const QA: { q: string; a: string; go?: { id: string; label: string } }[] = [
  {
    q: "What does Pratham do?",
    a: "He's a cybersecurity analyst. He combines offensive security with AI and automation for faster, end-to-end security. 80+ VAPT engagements across banking, energy, e-commerce, healthcare and IT.",
    go: { id: "work", label: "see his work" },
  },
  {
    q: "How does he use AI?",
    a: "He runs VAPT with Claude Code agents he built for recon, triage and reporting. Faster tests, more detail, and he verifies every finding himself.",
    go: { id: "ai", label: "see his AI workflow" },
  },
  {
    q: "Show me something fun",
    a: "There's a real lab terminal docked on the left edge (or press ` ). Try `nmap pratham` or `sudo hire` 😉",
    go: { id: "terminal", label: "open the terminal" },
  },
  {
    q: "Is he certified?",
    a: "Yep: CEH v13, CRTP, CAP, CRTA, API Pentesting, Google Cybersecurity and Cisco Network Security. All verifiable.",
    go: { id: "certs", label: "show the badges" },
  },
  {
    q: "Does he give talks?",
    a: "10+ talks so far, including DevFest, on cybersecurity and AI security.",
    go: { id: "speaking", label: "see him on stage" },
  },
  {
    q: "Can I hire him?",
    a: "Absolutely, he's open to security roles, reviews and speaking. Drop a message and he'll get back to you.",
    go: { id: "contact", label: "open the contact form" },
  },
];

export default function TourBot() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "hi! I'm Pratham 👋 want a quick tour of this page?" }]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setHint(true), 6000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (item: (typeof QA)[number]) => {
    setMsgs((m) => [...m, { from: "me", text: item.q }]);
    setAsked((a) => [...a, item.q]);
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: item.a, go: item.go }]);
    }, 700 + item.a.length * 6);
  };

  const remaining = QA.filter((x) => !asked.includes(x.q));

  return (
    <div className={`tour ${open ? "tour--open" : ""}`}>
      {!open && hint && (
        <button className="tour__hint" onClick={() => setOpen(true)}>
          hi! want a tour of this page?
        </button>
      )}
      {open && (
        <div className="tour__panel" role="dialog" aria-label="Page tour chat">
          <div className="tour__head">
            <span className="tour__avatar" aria-hidden>
              <Face />
            </span>
            <div>
              <strong>Pratham</strong>
              <small>
                <span className="live-dot" /> online · tour guide
              </small>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close tour">
              ×
            </button>
          </div>
          <div className="tour__body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div key={i} className={`tour__msg tour__msg--${m.from}`}>
                <p>{m.text}</p>
                {m.go && (m.go.id === "terminal" || !!document.getElementById(m.go.id)?.getClientRects().length) && (
                  <button
                    className="tour__go"
                    onClick={() => {
                      if (m.go!.id === "terminal") {
                        window.dispatchEvent(new Event("terminal:open"));
                        setOpen(false);
                      } else document.getElementById(m.go!.id)?.scrollIntoView({ behavior: "smooth" });
                      if (window.innerWidth < 640) setOpen(false);
                    }}
                  >
                    {m.go.label} →
                  </button>
                )}
              </div>
            ))}
            {typing && (
              <div className="tour__msg tour__msg--bot">
                <p className="tour__typing" aria-label="typing">
                  <i /> <i /> <i />
                </p>
              </div>
            )}
          </div>
          <div className="tour__chips">
            {remaining.length ? (
              remaining.map((x) => (
                <button key={x.q} onClick={() => ask(x)} disabled={typing}>
                  {x.q}
                </button>
              ))
            ) : (
              <p className="hand">that&apos;s the whole tour! thanks for visiting ✨</p>
            )}
          </div>
        </div>
      )}
      <button
        className="tour__fab"
        onClick={() => {
          setOpen((o) => !o);
          setHint(false);
        }}
        aria-label={open ? "Close tour" : "Open page tour"}
        aria-expanded={open}
      >
        {open ? "×" : <Face />}
      </button>
    </div>
  );
}
