import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Nav from "@/components/Nav";
import Principles from "@/components/Principles";
import Ticker from "@/components/Ticker";
import Work from "@/components/Work";
import { site } from "@/content";

/** Structured data so search engines know who the page is about. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  description: site.description,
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
        <Work />
        <Principles />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
