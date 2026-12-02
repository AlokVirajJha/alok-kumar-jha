import { site } from "@/content";
import Reveal from "./Reveal";

export default function Hero() {
  const { hero } = site;
  const initial = site.firstName.charAt(0).toUpperCase();

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="dot" aria-hidden="true" />
              {hero.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1>
              {hero.headline.before}
              <span className="mark">{hero.headline.highlight}</span>
              {hero.headline.after}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero-sub">{hero.sub}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero-cta">
              <a href={hero.primaryCta.href} className="btn btn-primary">
                {hero.primaryCta.label} <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href={hero.secondaryCta.href} className="btn btn-ghost">
                {hero.secondaryCta.label} <span className="arrow" aria-hidden="true">↓</span>
              </a>
            </div>

            <svg className="squiggle" viewBox="0 0 160 18" fill="none" aria-hidden="true">
              <path
                d="M2 12c14-10 26-10 40 0s26 10 40 0 26-10 40 0 26 10 36 2"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <div className="hero-meta">
              <span>Find me on</span>
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
              <a href={site.reddit.href} target="_blank" rel="noreferrer">
                Reddit intro ↗
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="stack">
          <div className="tile">
            {site.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.portrait} alt={`Portrait of ${site.name}`} />
            ) : (
              <span className="tile-mono" aria-hidden="true">
                {initial}
              </span>
            )}
          </div>

          <div className="badge" aria-hidden="true">
            <svg className="badge-ring" viewBox="0 0 128 128">
              <defs>
                <path id="badge-circle" d="M64,64 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <circle cx="64" cy="64" r="63" />
              <text>
                <textPath href="#badge-circle">{hero.badge}</textPath>
              </text>
            </svg>
            <span className="badge-core">✦</span>
          </div>

          <div className="sticker">
            <b>{hero.sticker.label}</b>
            {hero.sticker.value}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
