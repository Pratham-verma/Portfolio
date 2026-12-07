"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { Showcase as Item } from "@/lib/data";

const TICK = 4200;

function Copy({ cmd, label }: { cmd: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="sc__install">
      <span className="hand">{label}</span>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(cmd).then(() => {
            setDone(true);
            window.setTimeout(() => setDone(false), 1600);
          });
        }}
        aria-label={`Copy: ${cmd}`}
      >
        <code>
          <b>$</b> {cmd}
        </code>
        <span className="sc__copy">{done ? "copied ✓" : "copy"}</span>
      </button>
    </div>
  );
}

export default function Showcase({ p, i }: { p: Item; i: number }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const n = p.shots.length;
  // natural width / height of each shot, so a live frame can hug the active picture
  const [ratio, setRatio] = useState<number[]>(() => p.shots.map(() => 1.1));
  const screen = useRef<HTMLDivElement>(null);
  const measure = () => {
    const imgs = screen.current?.querySelectorAll("img");
    if (!imgs) return;
    setRatio((old) => old.map((v, j) => (imgs[j]?.naturalHeight ? imgs[j].naturalWidth / imgs[j].naturalHeight : v)));
  };
  // static export: pictures may finish loading before React attaches onLoad
  useEffect(measure, []);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), TICK);
    return () => clearTimeout(id);
  }, [active, paused, n]);

  const onMove = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`);
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
  };
  const onLeave = () => {
    setPaused(false);
    stage.current?.style.setProperty("--rx", "0deg");
    stage.current?.style.setProperty("--ry", "0deg");
  };

  // the two shots after the active one peek out behind it
  const back = [1, 2].filter((k) => k < n).map((k) => (active + k) % n);

  return (
    <article className={`sc sc--${p.frame} tone--${p.tone} ${i % 2 ? "sc--flip" : ""}`} data-reveal>
      <div className="sc__text">
        <p className="sc__kind">
          <span className="sc__num">0{i + 1}</span> {p.kind}
        </p>
        <h3>{p.title}</h3>
        <p className="sc__blurb">{p.blurb}</p>
        <ul className="sc__points">
          {p.points.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <ul className="chips">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {p.install && <Copy {...p.install} />}
        <div className="sc__links">
          <a href={p.live.href} target="_blank" rel="noreferrer" className="btn btn--primary">
            {p.live.label} <span aria-hidden>↗</span>
          </a>
          <a href={p.github} target="_blank" rel="noreferrer" className="link-arrow">
            Source code <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      <div className="sc__media">
        <div
          ref={stage}
          className="sc__stage"
          onPointerEnter={() => setPaused(true)}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          {back.map((k, j) => (
            <button
              key={p.shots[k].src}
              type="button"
              className={`sc__back sc__back--${j}`}
              onClick={() => setActive(k)}
              aria-label={`Show ${p.shots[k].label}`}
            >
              <img src={p.shots[k].src} alt="" loading="lazy" />
            </button>
          ))}

          <div className={`sc__frame sc__frame--${p.frame}`} style={{ "--ar": ratio[active] } as React.CSSProperties}>
            {/* live shots are real browser captures, so they bring their own toolbar */}
            {p.frame === "browser" && (
              <div className="sc__bar" aria-hidden>
                <i /> <i /> <i />
                <span className="sc__url">🔒 {p.url}</span>
              </div>
            )}
            <div className="sc__screen" ref={screen}>
              {p.shots.map((s, k) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={`${p.title}: ${s.label}`}
                  loading={p.frame === "live" ? "eager" : "lazy"}
                  data-on={k === active}
                  onLoad={measure}
                />
              ))}
            </div>
          </div>

          <span className="sc__sticker hand" aria-hidden>
            {p.sticker}
          </span>
        </div>

        <div className="sc__tabs" role="tablist" aria-label={`${p.title} screenshots`}>
          {p.shots.map((s, k) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={k === active}
              onClick={() => setActive(k)}
              style={{ "--t": `${TICK}ms` } as React.CSSProperties}
              data-paused={paused}
            >
              {s.label}
              {k === active && <i key={active} />}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
