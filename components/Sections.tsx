/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import CertSlider from "./CertSlider";
import { asset, blogs, journey, profile, skills, speakingPhotos, tools } from "@/lib/data";

const delay = (i: number, step = 80) => ({ "--d": `${i * step}ms` }) as React.CSSProperties;

export function Toolbox() {
  return (
    <section className="section" id="skills">
      <header className="section__head" data-reveal>
        <p className="eyebrow">02 · toolbox</p>
        <h2 className="section__title">
          What&apos;s in my <em>backpack</em>
        </h2>
      </header>
      <div className="skills">
        {skills.map((g, i) => (
          <div key={g.group} className="skill" data-reveal style={delay(i)}>
            <p className="skill__group">
              <span aria-hidden>{g.icon}</span> {g.group}
            </p>
            <p className="skill__hint">{g.hint}</p>
            <ul className="chips chips--lg">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="marquee" aria-label="Tools I use">
        <div className="marquee__track">
          {[...tools, ...tools].map((t, i) => (
            <span key={i} aria-hidden={i >= tools.length}>
              {t} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const latestCount = speakingPhotos.filter((p) => p.latest).length;

export function Speaking() {
  return (
    <section className="section" id="speaking">
      <header className="section__head" data-reveal>
        <p className="eyebrow">04 · on stage</p>
        <h2 className="section__title">
          I talk about security <em>so more people get it</em>
        </h2>
        <p className="section__lede">
          10+ sessions on emerging cybersecurity and AI security trends, including DevFest. Translating deep research into
          defense strategies people can actually use.
        </p>
      </header>
      <p className="hand polaroids__note" data-reveal>
        <span>latest</span> manifestation came true: my college invited me back as a guest to share my journey
      </p>
      {/* row breaks: phones put the new photos on their own row, wider screens pull 2 older photos up beside them */}
      <div className="polaroids" data-reveal>
        {speakingPhotos.map((p, i) => (
          <Fragment key={p.src}>
            {i === latestCount && <span className="polaroids__break polaroids__break--narrow" aria-hidden />}
            {i === latestCount + 2 && <span className="polaroids__break polaroids__break--wide" aria-hidden />}
            <figure
              className={`polaroid${p.latest ? " polaroid--latest" : ""}`}
              style={{ "--r": `${(i % 2 ? 1 : -1) * (1 + (i % 3))}deg` } as React.CSSProperties}
            >
              {p.latest && <span className="polaroid__new">new</span>}
              <img src={p.src} alt={p.caption} loading="lazy" />
              <figcaption className="hand">{p.caption}</figcaption>
            </figure>
          </Fragment>
        ))}
      </div>
      <div className="wall" data-reveal>
        <p className="hand wall__note">achievements &amp; events wall 🏆</p>
        <a href={asset("achievements-hd.jpg")} target="_blank" rel="noopener noreferrer" title="Open full size">
          <img src={asset("achievements-hd.jpg")} alt="Collage of achievements and events" width={2560} height={1440} loading="lazy" decoding="async" />
        </a>
      </div>
    </section>
  );
}

export function Certs() {
  return (
    <section className="section" id="certs">
      <header className="section__head" data-reveal>
        <p className="eyebrow">05 · verified</p>
        <h2 className="section__title">
          Badges earned <em>the hard way</em>
        </h2>
      </header>
      <CertSlider />
    </section>
  );
}

export function Journey() {
  return (
    <section className="section" id="journey">
      <header className="section__head" data-reveal>
        <p className="eyebrow">06 · the journey so far</p>
        <h2 className="section__title">
          From curious student <em>to breaker of things</em>
        </h2>
      </header>
      <ol className="timeline">
        {journey.map((j, i) => (
          <li key={j.title} className="timeline__item" data-reveal style={delay(i, 90)}>
            <span className="timeline__num">{String(i + 1).padStart(2, "0")}</span>
            <div className="timeline__card">
              <p className="timeline__when">{j.when}</p>
              <h3>{j.title}</h3>
              <p className="timeline__place">{j.place}</p>
              <p className="hand timeline__note">{j.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="more-link" data-reveal>
        <a href={profile.cv} target="_blank" rel="noreferrer" className="link-arrow">
          Full story in my resume <span aria-hidden>↗</span>
        </a>
      </p>
    </section>
  );
}

export function Writing() {
  return (
    <section className="section hide-mobile" id="writing">
      <header className="section__head" data-reveal>
        <p className="eyebrow">07 · writing</p>
        <h2 className="section__title">
          Notes from <em>the lab</em>
        </h2>
        <p className="section__lede">I write guides so the next person spends fewer late nights than I did.</p>
      </header>
      <div className="blogs">
        {blogs.map((b, i) => (
          <a key={b.url + i} href={b.url} target="_blank" rel="noreferrer" className="blog" data-reveal style={delay(i % 3, 80)}>
            <div className="blog__img">
              <img src={b.image} alt="" loading="lazy" />
            </div>
            <div className="blog__body">
              <p className="card__tag">{b.tag}</p>
              <h3>{b.title}</h3>
              <p>{b.blurb}</p>
              <span className="link-arrow">
                Read on Medium <span aria-hidden>↗</span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {profile.name} · handcrafted in {profile.location}
      </p>
      <nav aria-label="Footer">
        <a href="#work">Work</a>
        <a href={profile.cv} target="_blank" rel="noreferrer">
          Resume
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={profile.links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={profile.links.medium} target="_blank" rel="noreferrer">
          Medium
        </a>
      </nav>
    </footer>
  );
}
