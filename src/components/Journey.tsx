import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Journey() {
  const { journey } = site;

  return (
    <section className="section" id="journey">
      <div className="container">
        <SectionHead index="04 — Journey" title={journey.title} lede={journey.lede} />

        <div className="timeline">
          {journey.milestones.map((m, i) => (
            <Reveal key={`${m.title}-${i}`} delay={i * 60}>
              <div className="tl">
                <div className="tl-period">{m.period}</div>
                <div>
                  <h3>{m.title}</h3>
                  <p className="tl-org">{m.org}</p>
                  <p>{m.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
