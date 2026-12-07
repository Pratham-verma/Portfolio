"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { profile, speakingPhotos } from "@/lib/data";
import Character from "./Character";

// Faint photo wall that drifts behind the loader.
const PHOTOS = [profile.photo, ...speakingPhotos.map((p) => p.src)];
const ROW_A = [...PHOTOS, ...PHOTOS];
const ROW_B = [...[...PHOTOS].reverse(), ...[...PHOTOS].reverse()];

const CAPTIONS = ["verifying visitor", "checking your connection", "scanning for threats", "you're clear, welcome in ✓"];
const STEPS = ["visitor", "scan", "access"];
const DURATION = 2200;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Shield outline, shared by the fill, the clip and the ink stroke.
const SHIELD = "M80 12 140 34v52c0 44-26 74-60 90-34-16-60-46-60-90V34Z";
const WAVE = "M-160 6q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0";

type Phase = "intro" | "run" | "check" | "exit" | "gone";

const INTRO = 1100; // character says hi before the shield appears
type VTDocument = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };

export default function Loader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("intro");
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const charRef = useRef<SVGSVGElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (document.documentElement.dataset.booted) {
      setPhase("gone");
      return;
    }
    const root = rootRef.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 600 : DURATION;
    document.body.style.overflow = "hidden";

    let raf = 0;
    let stageNow = 0;
    let completed = false;
    let exiting = false;
    const timers: number[] = [];
    let start = 0;

    const setP = (p: number) => {
      root?.style.setProperty("--p", p.toFixed(4));
      const s = p >= 1 ? 3 : p >= 0.67 ? 2 : p >= 0.34 ? 1 : 0;
      if (s !== stageNow) {
        stageNow = s;
        setStage(s);
      }
    };

    // Mark the visit as booted and hand the page back.
    const release = () => {
      window.removeEventListener("keydown", skip);
      root?.removeEventListener("click", skip);
      document.body.style.overflow = "";
      document.documentElement.dataset.booted = "1";
      try {
        sessionStorage.setItem("booted", "1");
      } catch {}
    };

    const exit = () => {
      if (exiting) return;
      exiting = true;
      const art = document.querySelector<HTMLElement>(".hero__art");
      const vtDoc = document as VTDocument;

      if (!reduce && vtDoc.startViewTransition) {
        // The loader lifts away while the page slides up into place.
        // The character simply arrives with the page (no animation of its own).
        const vt = vtDoc.startViewTransition(() => {
          flushSync(() => setPhase("gone"));
          release();
          art?.classList.add("is-in", "no-anim");
          window.dispatchEvent(new Event("app:booted"));
        });
        vt.finished.finally(() => art?.classList.remove("no-anim"));
        return;
      }

      // Fallback: fade the loader away while the hero animates in behind it.
      art?.classList.add("is-in", "no-anim");
      setPhase("exit");
      window.dispatchEvent(new Event("app:booted"));
      timers.push(
        window.setTimeout(() => {
          release();
          setPhase("gone");
        }, reduce ? 300 : 950)
      );
    };

    // Shield is full: draw the check, stamp it, hold a beat, then leave.
    const complete = () => {
      if (completed) return;
      completed = true;
      cancelAnimationFrame(raf);
      setP(1);
      setPhase("check");
      timers.push(window.setTimeout(exit, reduce ? 150 : 1000));
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setP(ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
      else complete();
    };
    const intro = reduce ? 0 : INTRO;
    // The character says hi first, then the shield appears and the check runs.
    timers.push(
      window.setTimeout(() => {
        if (completed) return;
        setPhase("run");
        start = performance.now();
        raf = requestAnimationFrame(tick);
      }, intro)
    );
    // Safety net: if frames are paused (hidden tab), still finish on time.
    timers.push(window.setTimeout(complete, intro + dur + 600));

    function skip() {
      completed = true;
      cancelAnimationFrame(raf);
      setP(1);
      exit();
    }

    window.addEventListener("keydown", skip, { once: true });
    root?.addEventListener("click", skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      root?.removeEventListener("click", skip);
      document.body.style.overflow = "";
    };
  }, []);

  // Eyes: follow the visitor's cursor; otherwise scan around (intro) or watch the shield.
  useEffect(() => {
    if (phase === "gone") return;
    let lastMove = 0;
    let flip = 1;
    const onMove = (e: PointerEvent) => {
      const el = charRef.current;
      // while the shield is checking, he keeps his eyes on the laptop
      if (!el || phase === "run") return;
      lastMove = performance.now();
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.4);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 220);
      setEye({ x: (dx / d) * 3.6 * k, y: (dy / d) * 2.8 * k });
    };
    const idle = window.setInterval(() => {
      if (performance.now() - lastMove < 1500) return;
      if (phase === "intro") {
        flip = -flip;
        setEye({ x: 3.4 * flip, y: 0.6 });
      } else if (phase === "run") {
        setEye({ x: 0.6, y: 3 });
      } else {
        setEye({ x: 0, y: 0.4 });
      }
    }, 520);
    if (phase === "run") setEye({ x: 0.6, y: 3 });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      clearInterval(idle);
      window.removeEventListener("pointermove", onMove);
    };
  }, [phase]);

  if (phase === "gone") return null;

  const say =
    phase === "intro"
      ? "hey there! 👋"
      : phase === "run"
        ? ["hmm… 🧐", "scanning you…", "almost there…"][Math.min(stage, 2)]
        : "you're good, come in! 👋";
  const happy = phase === "check" || phase === "exit";

  return (
    <div ref={rootRef} className="boot" data-phase={phase} data-stage={stage} role="status" aria-live="polite">
      <div className="boot__bg" aria-hidden>
        {[ROW_A, ROW_B].map((row, r) => (
          <div key={r} className={`boot__row boot__row--${r ? "b" : "a"}`}>
            {row.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" decoding="async" />
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">Loading portfolio</span>
      <div className="boot__stack">
        <div className="boot__scene">
        <div
          className="boot__char"
          style={{ "--ry": `${eye.x * 2.4}deg`, "--rx": `${-eye.y * 1.6}deg` } as React.CSSProperties}
        >
          <p className="boot__say" key={say}>
            {say}
          </p>
          <Character svgRef={charRef} eye={eye} happy={happy} laptop={phase !== "intro"} tilt={eye.x * 0.7} depth className="boot__char-svg" />
          <span className="boot__floor" aria-hidden />
        </div>
        <div className="boot__figure">
          <span className="boot__ring" />
          <span className="boot__ring boot__ring--2" />
          <svg className="boot__shield" viewBox="0 0 160 190" aria-hidden>
            <defs>
              <clipPath id="boot-clip">
                <path d={SHIELD} />
              </clipPath>
              <linearGradient id="boot-liquid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3fbf7f" />
                <stop offset="1" stopColor="#1c8a55" />
              </linearGradient>
              <linearGradient id="boot-sheen" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path d={SHIELD} className="boot__paper" />

            <g clipPath="url(#boot-clip)">
              {/* liquid rises with --p: a darker back wave and a brighter front wave */}
              <g className="boot__liquid">
                <g className="boot__wave boot__wave--back">
                  <path d={`${WAVE}V220H-160Z`} className="boot__back" />
                </g>
                <g className="boot__wave">
                  <path d={`${WAVE.replace("M-160 6", "M-160 10")}V220H-160Z`} fill="url(#boot-liquid)" />
                  <path d={WAVE.replace("M-160 6", "M-160 10")} className="boot__crest" />
                </g>
                <text x="44" y="78" className="boot__bit boot__bit--a">
                  1
                </text>
                <text x="108" y="92" className="boot__bit boot__bit--b">
                  0
                </text>
                <text x="70" y="112" className="boot__bit boot__bit--c">
                  1
                </text>
              </g>

              {/* id printed in white: only readable over the liquid */}
              <text x="80" y="156" textAnchor="middle" className="boot__white">
                ID · PV-2026
              </text>

              {/* scanner sweep + glossy sheen */}
              <rect x="10" y="0" width="140" height="10" className="boot__scan" />
              <rect x="-40" y="-10" width="34" height="220" fill="url(#boot-sheen)" className="boot__sheen" />
            </g>


            {/* keyhole → check */}
            <g className="boot__lock">
              <circle cx="80" cy="94" r="9" />
              <path d="M76 99h8l3 17H73Z" />
            </g>
            <path d="M63 98l12 12 23-25" className="boot__check" />

            {/* ink outline + glints on top */}
            <path d={SHIELD} className="boot__ink" />
            <path d="M131 44c1 14 1 30 0 44M118 158c4-4 8-9 11-14" className="boot__glint" />
          </svg>
        </div>
        </div>

        <span className="boot__badge" data-ok={happy}>
          <span className="boot__badge-icon" aria-hidden>
            <svg viewBox="0 0 24 24">
              <path d="m7 12.5 3.2 3.2L17 9" />
            </svg>
          </span>
          <span className="boot__badge-text">{phase === "run" ? "security check" : "access granted"}</span>
        </span>
        <p className="boot__cap" key={stage}>
          {CAPTIONS[stage]}
          {stage < 3 && (
            <>
              <i>.</i>
              <i>.</i>
              <i>.</i>
            </>
          )}
        </p>

        <div className="boot__steps" aria-hidden>
          {STEPS.map((s, i) => (
            <span key={s} className="boot__step">
              {i > 0 && (
                <span className="boot__line">
                  <i className={`boot__line-fill boot__line-fill--${i}`} />
                </span>
              )}
              <span className="boot__pill" data-on={i === 0 || stage >= i + 1}>
                {stage > i ? "✓ " : ""}
                {s}
              </span>
            </span>
          ))}
        </div>
      </div>
      <p className="boot__hint">click or press any key to skip</p>
    </div>
  );
}
