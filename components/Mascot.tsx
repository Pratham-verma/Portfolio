"use client";

import { useEffect, useRef, useState } from "react";
import Character from "./Character";

const TIPS = [
  "hey! this is me, the cartoon version 👋",
  "tip: reuse a password once, regret it forever.",
  "I've tested 80+ apps. none of them were boring 😄",
  "2FA is a seatbelt for your accounts. buckle up!",
  "psst… try typing `help` in the terminal below.",
  "if a link feels phishy, it probably is 🎣",
];

export default function Mascot() {
  const ref = useRef<SVGSVGElement>(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [tip, setTip] = useState<number | null>(null);
  const [happy, setHappy] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let px = 0;
    let py = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.4;
      const dx = px - cx;
      const dy = py - cy;
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260);
      setEye({ x: (dx / d) * 3.6 * k, y: (dy / d) * 2.8 * k });
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (tip === null) return;
    const id = window.setTimeout(() => setTip(null), 4200);
    return () => clearTimeout(id);
  }, [tip]);

  const poke = () => {
    setTip((t) => (t === null ? 0 : (t + 1) % TIPS.length));
    setHappy(true);
    window.setTimeout(() => setHappy(false), 1200);
  };

  const tilt = eye.x * 0.7;

  return (
    <div className="mascot">
      {/* ---- stickers: things that define me ---- */}
      <div className="st st-term" aria-hidden>
        <div className="st-term__bar">
          <i /> <i /> <i />
        </div>
        <p>
          <b>$</b> whoami
        </p>
        <p className="st-term__out">professional hacker_</p>
      </div>

      <div className="st st-tag" aria-hidden>
        <span className="st-tag__hole" />
        <span>🐞 bug hunter</span>
      </div>

      <div className="st st-key" aria-hidden>
        <span className="st-key__top">
          80+
          <small>VAPT projects</small>
        </span>
      </div>

      <div className="st st-ticket" aria-hidden>
        <svg viewBox="0 0 24 24">
          <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm-7 9a7 7 0 0 0 14 0M12 19v3" />
        </svg>
        <span>
          Public speaker
          <small>DevFest &amp; more</small>
        </span>
      </div>

      <div className="st st-stamp" aria-hidden>
        <svg viewBox="0 0 24 24">
          <path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        <span>
          End-to-end security
          <small>web · mobile · API · network</small>
        </span>
      </div>

      <div className="st st-note" aria-hidden>
        <span className="st-note__tape" />I write on
        <br />
        Medium ✍️
      </div>

      <div className="st st-seal" aria-hidden>
        <svg viewBox="0 0 100 100" className="st-seal__ring">
          <defs>
            <path id="seal-path" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
          </defs>
          <text>
            <textPath href="#seal-path">CERTIFIED · CEH · CRTP · CRTA · CAP ·</textPath>
          </text>
        </svg>
        <span className="st-seal__core">🛡️</span>
      </div>

      <svg className="st-cursor" viewBox="0 0 32 32" aria-hidden>
        <path d="M4 3l24 10-10 3-4 11Z" />
      </svg>

      <p className="mascot__note">
        psst, I&apos;m following
        <br />
        your cursor
        <svg viewBox="0 0 60 40" aria-hidden>
          <path d="M4 30C18 34 36 28 50 10m0 0-11 2m11-2 1 11" />
        </svg>
      </p>

      <div className={`mascot__bubble ${tip !== null ? "is-on" : ""}`} aria-live="polite">
        {tip !== null ? TIPS[tip] : ""}
      </div>

      {/* ---- the character ---- */}
      <button className={`mascot__btn ${happy ? "is-happy" : ""}`} onClick={poke} aria-label="Poke the cartoon Pratham for a security tip">
        <Character svgRef={ref} eye={eye} happy={happy} tilt={tilt} />
      </button>
    </div>
  );
}
