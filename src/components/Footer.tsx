import { site } from "@/content";
import Reveal from "./Reveal";

export default function Footer() {
  const parts = site.name.split(" ");
  const last = parts.pop() ?? "";
  const rest = parts.join(" ");
  const year = site.year;

  return (
    <footer className="footer">
      <div className="container">
        <Reveal>
          <p className="footer-name">
            {rest} <span>{last}</span>
          </p>

          <div className="footer-row">
            <span>
              © {year} {site.name}. All rights reserved.
            </span>

            <div className="footer-links">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
              <a href={site.reddit.href} target="_blank" rel="noreferrer">
                Reddit intro
              </a>
            </div>

            <a href="#top" className="to-top">
              Back to top ↑
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
