import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Work() {
  const { work } = site;

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead index="02 — Work" title={work.title} lede={work.lede} />

        <div className="work-grid">
          {work.projects.map((p, i) => (
            <Reveal key={`${p.name}-${i}`} delay={i * 90} className="stretch">
              <article className="card">
                <div className={`card-tile hue-${p.hue}`}>
                  <div className="dot-grid" aria-hidden="true" />
                  <span className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="card-body">
                  <span className="card-year">{p.year}</span>
                  <h3>{p.name}</h3>
                  <p className="tagline">{p.tagline}</p>
                  <p className="desc">{p.description}</p>

                  <div className="tags">
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="card-links">
                    {p.links.map((l) => {
                      const external = l.href.startsWith("http");
                      return (
                        <a key={l.label} href={l.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                          {l.label} <span aria-hidden="true">↗</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
