import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/dm-sans/wght-italic.css";
import "./globals.css";
import { site } from "@/content";

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [site.name, site.role, "founder", "builder"],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    title,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf3e7",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before anything in <body> is painted: flags the document as JS-enabled so
 * `.reveal` blocks can start hidden and be animated in. No JS → nothing is hidden.
 */
const enableJsFlag = `document.documentElement.classList.add("js");`;

/**
 * Fade-in on first viewport entry. Plain DOM + IntersectionObserver, independent of
 * React hydration, with a no-IntersectionObserver fallback that shows everything.
 */
const revealScript = `(function(){function run(){var els=document.querySelectorAll(".reveal");if(!els.length)return;if(!("IntersectionObserver" in window)){for(var i=0;i<els.length;i++){els[i].classList.add("is-visible")}return}var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}})},{threshold:0.12,rootMargin:"0px 0px -6% 0px"});for(var j=0;j<els.length;j++){io.observe(els[j])}}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",run)}else{run()}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script dangerouslySetInnerHTML={{ __html: enableJsFlag }} />
        {children}
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </body>
    </html>
  );
}
