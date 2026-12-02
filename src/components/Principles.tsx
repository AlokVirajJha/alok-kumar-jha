import { site } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Principles() {
  const { principles } = site;

  return (
    <section className="section principles" id="principles">
      <div className="container">
        <SectionHead index="03 — How I work" title={principles.title} lede={principles.lede} />

        <div className="pr-grid">
          {principles.items.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="stretch">
              <div className={`pr ${i === 0 ? "is-accent" : ""}`}>
                <span className="pr-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
