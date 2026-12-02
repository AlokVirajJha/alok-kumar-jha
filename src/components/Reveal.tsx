import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Stagger delay in ms. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Marks a block to fade + lift into view the first time it enters the viewport.
 *
 * The animation itself is driven by a tiny inline script in `layout.tsx`
 * (IntersectionObserver adds `.is-visible`) — deliberately *not* by React state,
 * so the content is never hidden if JS is slow, blocked, or hydration is pending.
 * Without JS, `.reveal` elements are simply visible (progressive enhancement).
 */
export default function Reveal({ children, delay = 0, className = "", style }: Props) {
  return (
    <div
      className={`reveal ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
