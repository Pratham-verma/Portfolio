import { industries, profile } from "@/lib/data";
import Mascot from "./Mascot";
import TypingRoles from "./TypingRoles";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <h1 className="hero__title" data-reveal>
          <span className="hero__hello">
            <span className="hero__wave" aria-hidden>
              👋
            </span>
            Hello
          </span>
          I&apos;m <span className="hero__name">{profile.first}!</span>
        </h1>
        <p className="hero__role" data-reveal>
          <span className="hero__prompt">~/</span>
          <TypingRoles roles={profile.roles} />
        </p>
        <p className="hero__bio" data-reveal>
          {profile.bio}
        </p>
        <p className="hero__sectors" data-reveal aria-label="Industries I've secured">
          <span className="hero__sectors-label">industries I&apos;ve secured</span>
          {industries.map((s, i) => (
            <span key={s.label} title={s.label}>
              {i > 0 && <i aria-hidden>·</i>}
              {s.icon} {s.short}
            </span>
          ))}
        </p>
        <div className="hero__cta" data-reveal>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn--primary btn--connect">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.63V21h-4V9.75Z" />
            </svg>
            connect
          </a>
          <a href="#contact" className="hero__work">
            Work with Me!
          </a>
        </div>
      </div>
      <div className="hero__art" data-reveal>
        <Mascot />
      </div>
      <a href="#work" className="hero__scroll" aria-label="Scroll to my work">
        <span />
      </a>
    </section>
  );
}
