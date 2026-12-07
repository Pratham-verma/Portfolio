import { featured, moreProjects, profile, stats, type Project } from "@/lib/data";
import Showcase from "./Showcase";
import LabSlider from "./LabSlider";

function Links({ p }: { p: Project }) {
  return (
    <div className="links">
      <a href={p.github} target="_blank" rel="noreferrer" className="link-arrow">
        Code <span aria-hidden>↗</span>
      </a>
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="link-arrow link-arrow--live">
          <span className="live-dot" /> Live demo <span aria-hidden>↗</span>
        </a>
      )}
    </div>
  );
}

export function Stats() {
  return (
    <section className="stats" aria-label="Quick numbers">
      {stats.map((s, i) => (
        <div key={s.label} className="stat" data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  );
}

export default function Work() {
  return (
    <section className="section" id="work">
      <header className="section__head" data-reveal>
        <p className="eyebrow">01 · selected work</p>
        <h2 className="section__title">
          Things I&apos;ve built <em>to keep people safe</em>
        </h2>
        <p className="section__lede">Tools I ship for pentesters and developers, and use on real engagements myself.</p>
      </header>

      <div className="featured">
        {featured.map((p, i) => (
          <Showcase key={p.title} p={p} i={i} />
        ))}
      </div>

      <LabSlider items={moreProjects} />
      <p className="more-link" data-reveal>
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="link-arrow">
          See everything on GitHub <span aria-hidden>↗</span>
        </a>
      </p>
    </section>
  );
}
