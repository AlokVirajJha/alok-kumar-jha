"use client";

import { useEffect, useState } from "react";
import { site } from "@/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Solid/blurred background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the menu if the viewport grows past the desktop breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const mobileLinks = [...site.nav, { label: "Contact", href: "#contact" }];

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" onClick={() => setOpen(false)} aria-label={`${site.name} — back to top`}>
            <span className="brand-mark" aria-hidden="true">
              {site.initials}
            </span>
            <span>{site.name}</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {site.nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#contact" className="btn btn-primary btn-sm">
            Get in touch <span className="arrow" aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ul className="menu-list">
            {mobileLinks.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                  <small>0{i + 1}</small>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot">
          <a className="btn btn-primary" href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>
            Email me
          </a>
          <a
            className="btn btn-ghost"
            href={site.reddit.href}
            target="_blank"
            rel="noreferrer"
            tabIndex={open ? 0 : -1}
          >
            Reddit intro ↗
          </a>
        </div>
      </div>
    </>
  );
}
