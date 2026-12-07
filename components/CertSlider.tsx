"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { certs } from "@/lib/data";

// Manual slider: arrows, mouse drag, touch swipe and trackpad. No auto-slide.
export default function CertSlider() {
  const lane = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = lane.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2 });
  };

  useEffect(() => {
    update();
    addEventListener("resize", update);
    const move = (e: PointerEvent) => {
      const d = drag.current;
      const el = lane.current;
      if (!d || !el) return;
      const dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) < 5) return;
      d.moved = true;
      el.classList.add("is-dragging");
      el.scrollLeft = d.left - dx;
    };
    const up = () => {
      const d = drag.current;
      if (!d) return;
      justDragged.current = d.moved;
      drag.current = null;
      lane.current?.classList.remove("is-dragging");
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    return () => {
      removeEventListener("resize", update);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = lane.current;
    const card = el?.querySelector<HTMLElement>(".cert");
    if (!el) return;
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 16 : 240), behavior: "smooth" });
  };

  return (
    <div className="certs-wrap" data-reveal>
      <div className="lab-nav certs-nav">
        <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous certificate">
          ←
        </button>
        <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label="Next certificate">
          →
        </button>
      </div>
      <div
        ref={lane}
        className="certs"
        onScroll={update}
        onPointerDown={(e) => {
          // touch and pen already scroll natively; mouse gets click-and-drag
          if (e.pointerType !== "mouse" || e.button !== 0 || !lane.current) return;
          drag.current = { x: e.clientX, left: lane.current.scrollLeft, moved: false };
        }}
        onClickCapture={(e) => {
          if (justDragged.current) {
            e.preventDefault();
            e.stopPropagation();
            justDragged.current = false;
          }
        }}
      >
        {certs.map((c) => (
          <a key={c.name} href={c.url} target="_blank" rel="noreferrer" className="cert" draggable={false}>
            <div className="cert__paper">
              <div className="cert__img">
                <img src={c.image} alt={`${c.name} certificate`} loading="lazy" draggable={false} />
              </div>
              <p className="cert__kicker">certificate of achievement</p>
              <h3>{c.name}</h3>
              <p className="cert__issuer">issued by {c.issuer}</p>
              <div className="cert__foot">
                <span className="cert__sign">
                  <span className="cert__id" title={c.id}>
                    {c.id.length > 12 ? c.id.slice(0, 12) + "…" : c.id}
                  </span>
                  <span className="cert__line">credential id</span>
                </span>
                <span className="cert__seal" aria-hidden>
                  ✦
                </span>
              </div>
            </div>
            <span className="cert__verify">
              verify <span aria-hidden>↗</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
