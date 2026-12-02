import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function About() {
  const { about } = site;

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead index="01 — About" title={about.title} />

        <div className="about-grid">
          <Reveal delay={60}>
            <p className="about-lede">{about.lede}</p>
            <div className="about-body">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="interests">
              <span className="label">Interests</span>
              <ul>
                {about.interests.map((item) => (
                  <li className="tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <aside className="facts" aria-label="Quick facts">
              <h3>Quick facts</h3>
              <dl>
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
