import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Beliefs() {
  const { beliefs } = site;

  return (
    <section className="section beliefs" id="beliefs">
      <div className="container">
        <SectionHead index="03 — Beliefs" title={beliefs.title} lede={beliefs.lede} />

        <div className="belief-grid">
          {beliefs.items.map((b, i) => (
            <Reveal key={b.title} delay={i * 80} className="stretch">
              <div className={`belief ${i === 0 ? "is-accent" : ""}`}>
                <span className="belief-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
