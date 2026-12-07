"use client";

import { useEffect, useRef, useState } from "react";
import { certs, featured, moreProjects, profile, skills, tools } from "@/lib/data";
import { toggleTheme } from "./Nav";

/*
 * A docked lab terminal: a tab on the left edge that slides out a real-feeling shell.
 * Open with the tab, Ctrl+` or the ` key; `exit` or Esc closes it.
 *
 * Security model: everything here is a simulation running in the visitor's own browser.
 * - No network requests, no eval, no storage: input never leaves the page and is not saved.
 * - Output is plain text rendered by React (escaped), never HTML.
 * - Commands, files, sections and links are fixed allowlists with no prototype, so input
 *   like `cat constructor` or `open __proto__` cannot reach JavaScript internals.
 * - Input is length-capped and stripped of control / invisible / bidi characters,
 *   output is capped, and commands are rate-limited.
 */

type Line = { kind: "cmd" | "out" | "err" | "ok"; text: string; cwd?: string };

type Dict<T> = Readonly<Record<string, T>>;
// null-prototype, frozen lookup tables: only the keys written here exist
const table = <T,>(o: Record<string, T>): Dict<T> => Object.freeze(Object.assign(Object.create(null), o));
const get = <T,>(t: Dict<T>, k: string): T | undefined => (Object.prototype.hasOwnProperty.call(t, k) ? t[k] : undefined);

const MAX_INPUT = 120;
const MAX_LINES = 200;
const MIN_GAP = 120; // ms between commands
// control chars, zero-width and bidi overrides (display spoofing)
const UNSAFE = /[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g;
const clean = (s: string) => s.replace(UNSAFE, "").slice(0, MAX_INPUT);

const DIRS = table<string>({
  work: "work",
  projects: "work",
  skills: "skills",
  ai: "ai",
  talks: "speaking",
  certs: "certs",
  journey: "journey",
  blog: "writing",
  contact: "contact",
});
const FILES = table<() => string>({
  "about.txt": () => `${profile.name} · ${profile.role}\n${profile.bio}`,
  "tools.txt": () => tools.join("  ·  "),
  "skills.txt": () => skills.map((g) => `${g.group}\n  ${g.items.join(", ")}`).join("\n"),
  "certs.txt": () => certs.map((c) => `  🛡  ${c.name}  (${c.issuer})`).join("\n"),
  "secrets.txt": () => "cat: secrets.txt: Permission denied 😏",
});
const LINKS = table<string>({
  github: profile.links.github,
  linkedin: profile.links.linkedin,
  medium: profile.links.medium,
  cv: profile.cv,
});
// only ever open our own https links or same-site files
const safeUrl = (u: string) => {
  try {
    const url = new URL(u, location.href);
    return url.protocol === "https:" || url.origin === location.origin ? url.href : null;
  } catch {
    return null;
  }
};
const HELP: [string, string][] = [
  ["help", "show this list"],
  ["whoami", "who is this guy?"],
  ["ls", "list sections & files"],
  ["cd <dir>", "jump to a section (cd certs)"],
  ["cat <file>", "read a file (cat about.txt)"],
  ["projects", "things I've built"],
  ["open <x>", "github · linkedin · medium · cv"],
  ["nmap <host>", "scan something (try: nmap pratham)"],
  ["history", "what you've typed"],
  ["theme", "toggle dark / light"],
  ["sudo hire", "you know you want to"],
  ["clear", "clear screen (Ctrl+L)"],
  ["exit", "close the terminal (Esc)"],
];
const NAMES = ["help", "whoami", "ls", "cd", "cat", "projects", "open", "nmap", "history", "theme", "sudo", "clear", "exit", "pwd", "date", "echo"];
const WELCOME: Line[] = [
  { kind: "ok", text: "pratham-lab 2.0 · kali-ish · tty1" },
  { kind: "out", text: "type `help` to get started. Tab completes, ↑ ↓ for history." },
];
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [value, setValue] = useState("");
  const [cwd, setCwd] = useState("~");
  const [busy, setBusy] = useState(false);
  const hist = useRef<string[]>([]);
  const hIdx = useRef(-1);
  const timers = useRef<number[]>([]);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const lastRun = useRef(0);
  const print = (...l: Line[]) => setLines((x) => [...x, ...l].slice(-MAX_LINES));
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const stopStream = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setBusy(false);
  };
  const stream = (out: string[], gap = 260) => {
    setBusy(true);
    out.forEach((t, i) =>
      later(() => {
        print({ kind: t.startsWith("✓") ? "ok" : "out", text: t });
        if (i === out.length - 1) setBusy(false);
      }, gap * (i + 1)),
    );
  };

  // global shortcut: ` or Ctrl+` toggles, Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.closest("input, textarea, [contenteditable]") && !t.closest(".dock");
      if (e.key === "`" && (e.ctrlKey || !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const show = () => setOpen(true);
    addEventListener("keydown", onKey);
    addEventListener("terminal:open", show);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("terminal:open", show);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus({ preventScroll: true }), 250);
  }, [open]);
  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = (raw: string) => {
    const now = performance.now();
    if (now - lastRun.current < MIN_GAP) return;
    lastRun.current = now;
    const text = clean(raw).trim();
    print({ kind: "cmd", text, cwd });
    if (!text) return;
    hist.current = [text, ...hist.current].slice(0, 50);
    hIdx.current = -1;
    const [cmd, ...rest] = text.split(/\s+/);
    const arg = rest.join(" ");
    const c = cmd.toLowerCase();
    const out = (t: string) => print({ kind: "out", text: t });
    const err = (t: string) => print({ kind: "err", text: t });

    switch (c) {
      case "help":
        return out(HELP.map(([k, d]) => `  ${k.padEnd(13)} ${d}`).join("\n"));
      case "whoami":
        return out(FILES["about.txt"]());
      case "pwd":
        return out(`/home/guest/${cwd === "~" ? "" : cwd}`);
      case "date":
        return out(new Date().toString());
      case "echo":
        return out(arg);
      case "ls":
        return out(`${Object.keys(DIRS).filter((d) => d !== "projects").map((d) => d + "/").join("  ")}\n${Object.keys(FILES).join("  ")}`);
      case "cd": {
        const d = arg.replace(/\/$/, "").toLowerCase();
        if (!d || d === "~" || d === "..") {
          setCwd("~");
          return go("top");
        }
        const id = get(DIRS, d);
        if (!id) return err(`cd: no such directory: ${arg}`);
        // sections hidden on small screens have no box to scroll to
        if (!document.getElementById(id)?.getClientRects().length) return err(`cd: ${d}: only on a bigger screen`);
        setCwd(d);
        go(id);
        return print({ kind: "ok", text: `→ scrolled to ${d}` });
      }
      case "cat":
        if (!arg) return err("usage: cat <file>   (try: ls)");
      {
        const f = get(FILES, arg);
        return f ? out(f()) : err(`cat: ${arg}: No such file`);
      }
      case "projects":
        return out([...featured, ...moreProjects].map((p, i) => `  [${i + 1}] ${p.title}`).join("\n") + "\n\ncd work  → see them");
      case "open": {
        const link = get(LINKS, arg.toLowerCase());
        const url = link && safeUrl(link);
        if (!url) return err("usage: open github | linkedin | medium | cv");
        window.open(url, "_blank", "noopener,noreferrer");
        return print({ kind: "ok", text: `opening ${arg}…` });
      }
      case "nmap": {
        // simulated: nothing is ever sent over the network
        const host = arg || "pratham";
        if (!/^[a-z0-9.-]{1,40}$/i.test(host)) return err("nmap: invalid host");
        return stream([
          `Starting Nmap 7.95 ( simulated, no packets sent )`,
          `Nmap scan report for ${host}`,
          `PORT     STATE  SERVICE`,
          `22/tcp   open   curiosity`,
          `80/tcp   open   web-pentesting`,
          `443/tcp  open   api-security`,
          `1337/tcp open   claude-code-agents`,
          `8080/tcp open   public-speaking`,
          `✓ 5 services found. Verdict: hire-able.`,
        ]);
      }
      case "history":
        return out(hist.current.slice().reverse().map((h, i) => `  ${String(i + 1).padStart(3)}  ${h}`).join("\n"));
      case "theme":
      case "lights":
        toggleTheme();
        return print({ kind: "ok", text: "lights flipped 💡" });
      case "sudo":
        if (arg.toLowerCase() !== "hire") return err("usage: sudo hire");
        later(() => go("contact"), 1600);
        return stream(["[sudo] password for recruiter: ********", "✓ access granted. excellent decision 😄", "→ opening the contact form…"], 380);
      case "rm":
        return err("rm: not on my watch 🛑");
      case "clear":
        return setLines([]);
      case "exit":
        return setOpen(false);
      default:
        return err(`zsh: command not found: ${cmd}`);
    }
  };

  const complete = () => {
    const parts = value.split(" ");
    const pool = parts.length === 1 ? NAMES : parts[0] === "cd" ? Object.keys(DIRS) : parts[0] === "cat" ? Object.keys(FILES) : parts[0] === "open" ? Object.keys(LINKS) : [];
    const last = parts[parts.length - 1];
    const hits = pool.filter((n) => n.startsWith(last));
    if (hits.length === 1) setValue([...parts.slice(0, -1), hits[0]].join(" ") + (parts.length === 1 ? " " : ""));
    else if (hits.length > 1) print({ kind: "cmd", text: value, cwd }, { kind: "out", text: hits.join("  ") });
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (busy) return;
      run(value);
      setValue("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      complete();
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setLines([]);
    } else if (e.ctrlKey && e.key.toLowerCase() === "c") {
      if (input.current && input.current.selectionStart !== input.current.selectionEnd) return;
      e.preventDefault();
      stopStream();
      print({ kind: "cmd", text: value + "^C", cwd });
      setValue("");
    } else if (e.key === "ArrowUp" && hist.current.length) {
      e.preventDefault();
      hIdx.current = Math.min(hist.current.length - 1, hIdx.current + 1);
      setValue(hist.current[hIdx.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIdx.current = Math.max(-1, hIdx.current - 1);
      setValue(hIdx.current < 0 ? "" : hist.current[hIdx.current]);
    }
  };

  const Prompt = ({ dir }: { dir: string }) => (
    <span className="dock__ps">
      <b>guest@pratham</b>:<i>{dir}</i>$
    </span>
  );

  return (
    <>
      <button
        type="button"
        className={`dock__tab${open ? " is-hidden" : ""}`}
        onClick={() => setOpen(true)}
        aria-label="Open terminal"
        aria-expanded={open}
      >
        <span className="dock__tab-icon">&gt;_</span>
        <span className="dock__tab-text">terminal</span>
        <kbd>`</kbd>
        <span className="dock__live" aria-hidden />
      </button>

      <aside className={`dock${open ? " is-open" : ""}`} aria-label="Terminal" aria-hidden={!open} inert={!open}>
        <div className="dock__bar">
          <span className="dock__dot" />
          <span className="dock__dot" />
          <span className="dock__dot" />
          <em>guest@pratham-lab: {cwd}</em>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close terminal">
            ×
          </button>
        </div>
        <div className="dock__body" ref={body} onClick={() => window.getSelection()?.isCollapsed && input.current?.focus({ preventScroll: true })}>
          {lines.map((l, i) => (
            <pre key={i} className={`dock__line dock__line--${l.kind}`}>
              {l.kind === "cmd" && (
                <>
                  <Prompt dir={l.cwd ?? "~"} />{" "}
                </>
              )}
              {l.text}
            </pre>
          ))}
          <label className={`dock__prompt${busy ? " is-busy" : ""}`}>
            <Prompt dir={cwd} />
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(clean(e.target.value))}
              maxLength={MAX_INPUT}
              onKeyDown={onKey}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal input"
            />
          </label>
        </div>
        <div className="dock__chips">
          {["help", "whoami", "ls", "nmap pratham", "sudo hire"].map((c) => (
            <button key={c} type="button" onClick={() => !busy && run(c)}>
              {c}
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}
