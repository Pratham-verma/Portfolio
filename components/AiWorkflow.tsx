"use client";

import { useState } from "react";
import { aiDemoLines, aiStats, aiTrust, aiWorkflow } from "@/lib/data";

const fmt = (h: number) => (h < 1 ? `${Math.round(h * 60)}m` : `${h}h`);

export default function AiWorkflow() {
  const [active, setActive] = useState(aiWorkflow.length - 1);
  const step = aiWorkflow[active];
  const saved = Math.round((1 - step.aiH / step.manualH) * 100);
  const max = Math.max(...aiWorkflow.map((s) => s.manualH));

  return (
    <section className="section hide-mobile" id="ai">
      <header className="section__head" data-reveal>
        <p className="eyebrow">03 · how I work</p>
        <h2 className="section__title aiw__title">
          My brain + AI, <em>the ultimate combo</em>
        </h2>
        <p className="section__lede">
          My experience decides where to look and what really matters. The Claude Code agents I built handle recon, triage
          and reporting at machine speed. Together: faster tests, deeper coverage, and every finding still verified by me.
        </p>
      </header>

      <div className="aiw" data-reveal>
        <ol className="aiw__pipe" role="tablist" aria-label="VAPT workflow steps">
          {aiWorkflow.map((s, i) => (
            <li key={s.name} className="aiw__node">
              <button
                role="tab"
                aria-selected={i === active}
                className={`aiw__step ${i === active ? "is-on" : ""} ${s.humanOnly ? "is-human" : ""}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <span className="aiw__icon" aria-hidden>
                  {s.icon}
                </span>
                <span className="aiw__name">{s.name}</span>
                <span className="aiw__mini">{s.humanOnly ? "human-only" : `${fmt(s.manualH)} → ${fmt(s.aiH)}`}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="aiw__panel" role="tabpanel" aria-live="polite" key={active}>
          <div className="aiw__cols">
            <div>
              <p className="aiw__who">👤 what I do</p>
              <ul>
                {step.me.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="aiw__who aiw__who--ai">🤖 what the agent does</p>
              <ul>
                {step.ai.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          {step.humanOnly ? (
            <p className="aiw__guard">
              🔒 Exploitation stays 100% manual. AI never touches a live target on its own: I confirm every vulnerability
              by hand, within scope.
            </p>
          ) : (
            <div className="aiw__bars">
              <div className="aiw__bar">
                <span>manual</span>
                <i style={{ "--w": `${(step.manualH / max) * 100}%` } as React.CSSProperties} />
                <b>{fmt(step.manualH)}</b>
              </div>
              <div className="aiw__bar aiw__bar--ai">
                <span>me + AI</span>
                <i style={{ "--w": `${(step.aiH / max) * 100}%` } as React.CSSProperties} />
                <b>{fmt(step.aiH)}</b>
              </div>
              <span className="aiw__saved">−{saved}% time</span>
            </div>
          )}
        </div>
      </div>

      <div className="aiw__foot">
        <div className="aiw__stats" data-reveal>
          {aiStats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="term aiw__demo" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
          <div className="term__bar">
            <span /> <span /> <span />
            <em>claude code · vapt agent</em>
          </div>
          <div className="aiw__demo-body">
            {aiDemoLines.map((l, i) => (
              <p key={i} className={`aiw__line aiw__line--${l.k}`} style={{ "--i": i } as React.CSSProperties}>
                {l.k === "cmd" && <b>$ </b>}
                {l.t}
              </p>
            ))}
          </div>
        </div>
      </div>

      <ul className="chips aiw__trust" data-reveal>
        {aiTrust.map((t) => (
          <li key={t}>✓ {t}</li>
        ))}
      </ul>
    </section>
  );
}
