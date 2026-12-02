import { site, type IconName } from "@/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/** Minimal line icons (Lucide-style strokes) for the focus-area tiles. */
const icons: Record<IconName, React.ReactNode> = {
  people: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  helmet: (
    <>
      <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1z" />
      <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
      <path d="M4 15v-3a6 6 0 0 1 6-6" />
      <path d="M14 6a6 6 0 0 1 6 6v3" />
    </>
  ),
  factory: (
    <>
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" />
      <path d="M17 18h1" />
      <path d="M12 18h1" />
      <path d="M7 18h1" />
    </>
  ),
};

function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="tile-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function Focus() {
  const { focus } = site;

  return (
    <section className="section" id="focus">
      <div className="container">
        <SectionHead index="02 — Focus areas" title={focus.title} lede={focus.lede} />

        <div className="focus-grid">
          {focus.areas.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} className="stretch">
              <article className="card">
                <div className={`card-tile hue-${a.hue}`}>
                  <div className="dot-grid" aria-hidden="true" />
                  <Icon name={a.icon} />
                </div>

                <div className="card-body">
                  <h3>{a.title}</h3>
                  <p className="tagline">{a.summary}</p>
                  <p className="desc">{a.description}</p>

                  <div className="tags">
                    {a.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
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
