import { site } from "@/content";

/** Full-bleed, slightly tilted marquee band. Content is duplicated for a seamless loop. */
export default function Ticker() {
  const items = [...site.ticker, ...site.ticker];

  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker">
        <div className="ticker-track">
          {items.map((text, i) => (
            <span className="ticker-item" key={i}>
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
