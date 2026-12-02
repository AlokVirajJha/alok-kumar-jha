import { site } from "@/content";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";

export default function Contact() {
  const { contact } = site;

  return (
    <section className="contact" id="contact">
      <div className="contact-pattern" aria-hidden="true" />
      <svg className="contact-star" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 0 L58 42 L100 50 L58 58 L50 100 L42 58 L0 50 L42 42 Z" fill="currentColor" />
      </svg>

      <div className="container">
        <Reveal>
          <span className="label">05 — Contact</span>
          <h2>
            {contact.title.before}
            <em>{contact.title.highlight}</em>
          </h2>
          <p className="body">{contact.body}</p>
        </Reveal>

        <Reveal delay={100}>
          <div className="contact-row">
            <a className="email-btn" href={`mailto:${site.email}`}>
              {site.email} <span className="arrow" aria-hidden="true">↗</span>
            </a>
            <CopyButton value={site.email} />
          </div>

          <div className="socials">
            {site.socials.map((s) => (
              <a key={s.label} className="social" href={s.href} target="_blank" rel="noreferrer">
                {s.label}
                {s.handle ? <small>{s.handle}</small> : null}
              </a>
            ))}
            <a className="social" href={site.reddit.href} target="_blank" rel="noreferrer">
              Reddit <small>r/founder intro</small>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
