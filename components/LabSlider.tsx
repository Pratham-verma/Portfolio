"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/data";

const SPEED = 28; // px per second while auto-sliding
const RESUME = 2500; // ms of no interaction before auto-slide resumes
const GAP = 18;
const ease = (k: number) => 1 - Math.pow(1 - k, 3);

/*
 * One rAF loop owns the position. The track is moved with a sub-pixel transform
 * (not scrollLeft, which rounds and fights with wrapping), and the position is
 * always wrapped into one copy of the list, so dragging, arrows and auto-slide
 * can never pull against each other at the ends.
 */
export default function LabSlider({ items }: { items: Project[] }) {
  const lane = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const vel = useRef(0); // px per ms, for the fling after a drag
  const hold = useRef(0);
  const hovering = useRef(false);
  // arrow steps are stored as a distance from where they started, so wrapping can never flip them
  const tween = useRef<{ start: number; dist: number; t0: number; k: number } | null>(null);
  const drag = useRef<{ x: number; y: number; start: number; moved: boolean; lastX: number; lastT: number } | null>(null);
  const justDragged = useRef(false);

  const loopWidth = () => {
    const kids = track.current?.children;
    if (!kids || kids.length <= items.length) return 0;
    return (kids[items.length] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft;
  };
  const pause = (ms = RESUME) => (hold.current = performance.now() + ms);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const tw = tween.current;
      if (tw) {
        // the frame timestamp can be a little older than the click, so clamp at 0 too
        const k = Math.max(0, Math.min(1, (now - tw.t0) / 450));
        tw.k = k;
        pos.current = tw.start + tw.dist * ease(k);
        if (k >= 1) tween.current = null;
      } else if (!drag.current && Math.abs(vel.current) > 0.01) {
        pos.current += vel.current * dt;
        vel.current *= Math.pow(0.94, dt / 16);
      } else if (!still && !drag.current && !hovering.current && now >= hold.current && !document.hidden) {
        pos.current += (SPEED * dt) / 1000;
      }
      const w = loopWidth();
      if (w) pos.current = ((pos.current % w) + w) % w;
      if (track.current) track.current.style.transform = `translate3d(${-pos.current}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // keyboard focus inside the lane: bring that card into view (the lane never scrolls natively)
    const el = lane.current;
    const onScroll = () => el && (el.scrollLeft = 0);
    el?.addEventListener("scroll", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el?.removeEventListener("scroll", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // drag (mouse, pen and touch) is tracked on window so it keeps working outside the lane
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (!d.moved) {
        if (Math.abs(dx) < 5) return;
        // a mostly vertical touch is a page scroll, not a slide
        if (e.pointerType !== "mouse" && Math.abs(e.clientY - d.y) > Math.abs(dx)) {
          drag.current = null;
          return;
        }
        d.moved = true;
        lane.current?.classList.add("is-dragging");
      }
      const now = performance.now();
      vel.current = -(e.clientX - d.lastX) / Math.max(1, now - d.lastT);
      d.lastX = e.clientX;
      d.lastT = now;
      pos.current = d.start - dx;
    };
    const up = () => {
      const d = drag.current;
      if (!d) return;
      justDragged.current = d.moved;
      if (!d.moved || performance.now() - d.lastT > 80) vel.current = 0;
      drag.current = null;
      lane.current?.classList.remove("is-dragging");
      pause();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const card = track.current?.querySelector<HTMLElement>(".card--sm");
    const by = card ? card.offsetWidth + GAP : 250;
    vel.current = 0;
    const now = performance.now();
    // chain quick clicks: keep whatever the previous step still had to travel
    const tw = tween.current;
    const left = tw ? tw.dist * (1 - ease(tw.k)) : 0;
    tween.current = { start: pos.current, dist: left + dir * by, t0: now, k: 0 };
    pause(RESUME + 450);
  };

  return (
    <div className="lab-wrap" data-reveal>
      <div className="lab-head">
        <h3 className="subhead">
          <span className="hand">more from the lab</span>
        </h3>
        <div className="lab-nav">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project">
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next project">
            →
          </button>
        </div>
      </div>

      <div
        ref={lane}
        className="lab"
        onPointerEnter={(e) => e.pointerType === "mouse" && (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          tween.current = null;
          vel.current = 0;
          const now = performance.now();
          drag.current = { x: e.clientX, y: e.clientY, start: pos.current, moved: false, lastX: e.clientX, lastT: now };
        }}
        onClickCapture={(e) => {
          // a drag should not open a link
          if (justDragged.current) {
            e.preventDefault();
            e.stopPropagation();
            justDragged.current = false;
          }
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          tween.current = null;
          vel.current = 0;
          pos.current += e.deltaX;
          pause();
        }}
        onFocus={(e) => {
          const card = (e.target as HTMLElement).closest<HTMLElement>(".card--sm");
          if (card) {
            tween.current = null;
            vel.current = 0;
            pos.current = card.offsetLeft - 24;
          }
          pause(60_000);
        }}
        onBlur={() => pause()}
      >
        <div className="lab__track" ref={track}>
          {[...items, ...items].map((p, i) => (
            <article key={p.title + i} className={`card card--sm tone--${p.tone}`} aria-hidden={i >= items.length}>
              <div className="card__media">
                <img src={p.image} alt={i < items.length ? p.title : ""} loading="lazy" draggable={false} />
              </div>
              <div className="card__body">
                <p className="card__tag">{p.tags[0]}</p>
                <h4>{p.title}</h4>
                <p>{p.blurb}</p>
                <div className="links">
                  <a href={p.github} target="_blank" rel="noreferrer" className="link-arrow" tabIndex={i >= items.length ? -1 : undefined} draggable={false}>
                    Code <span aria-hidden>↗</span>
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="link-arrow link-arrow--live"
                      tabIndex={i >= items.length ? -1 : undefined}
                      draggable={false}
                    >
                      <span className="live-dot" /> Live demo <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
