import About from "@/components/About";
import Beliefs from "@/components/Beliefs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Focus from "@/components/Focus";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Nav from "@/components/Nav";
import Ticker from "@/components/Ticker";
import { site } from "@/content";

/** Structured data so search engines know who the page is about. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jamshedpur",
    addressRegion: "Jharkhand",
    addressCountry: "IN",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Nettur Technical Training Foundation (NTTF)" },
  knowsAbout: site.about.interests,
  sameAs: [site.reddit.href, ...site.socials.map((s) => s.href).filter((h) => h.startsWith("http"))],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Nav />

      <main>
        <Hero />
        <Ticker />
        <About />
        <Focus />
        <Beliefs />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
