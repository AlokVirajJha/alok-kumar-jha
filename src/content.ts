/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this one file to update the whole site.
 *
 *  ⚠️  Everything below is PLACEHOLDER copy, written before the text of the
 *      Reddit "About me" post was available. Replace it with the real thing.
 *      Anything in [square brackets] marks a spot that needs a specific fact
 *      (name, city, link…). Delete a project / milestone / social by removing
 *      its entry from the array — the layout adapts automatically.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };
export type Fact = { label: string; value: string };
export type Principle = { title: string; body: string };
export type Milestone = { period: string; title: string; org: string; body: string };
export type Hue = "vermilion" | "marigold" | "teal";
export type Project = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  hue: Hue;
  links: Link[];
};
export type Social = Link & { handle?: string };

export const site = {
  /** Identity ─────────────────────────────────────────────────────────── */
  name: "Alok Viraj Jha",
  firstName: "Alok",
  initials: "AVJ",
  role: "Founder",
  /** Copyright year shown in the footer (a constant — the page is fully static/prerendered). */
  year: 2026,
  /** Used in <title>, Open Graph, etc. */
  description:
    "Alok Viraj Jha — founder. Turning messy, real-world problems into simple, useful products.",
  email: "hello@example.com",
  /** Optional portrait. Drop a file in /public (e.g. /portrait.jpg) and set it here. Leave empty to show the monogram tile. */
  portrait: "",

  /** Links ────────────────────────────────────────────────────────────── */
  reddit: {
    label: "Read my Reddit intro",
    href: "https://www.reddit.com/r/founder/comments/1y5tejp/about_me_alok_viraj_jha/",
  },
  socials: [
    { label: "LinkedIn", href: "#", handle: "[your-handle]" },
    { label: "X / Twitter", href: "#", handle: "[@handle]" },
    { label: "GitHub", href: "#", handle: "[@handle]" },
  ] as Social[],

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "How I work", href: "#principles" },
    { label: "Journey", href: "#journey" },
  ] as Link[],

  /** Hero ─────────────────────────────────────────────────────────────── */
  hero: {
    eyebrow: "Founder · Builder · [City, Country]",
    headline: {
      before: "Hi, I’m Alok. I turn ",
      highlight: "messy problems",
      after: " into products people love.",
    },
    sub: "Founder at [Company], where we’re building [what you’re building] for [who it’s for]. This is the short version of me — the longer story is in my Reddit intro.",
    primaryCta: { label: "Say hello", href: "#contact" },
    secondaryCta: { label: "See my work", href: "#work" },
    /** Rotating sticker text (upper-case, short). */
    badge: "OPEN TO NEW THINGS • LET’S TALK • ",
    /** Small floating note on the portrait tile. */
    sticker: { label: "Currently", value: "Building [Company]" },
  },

  /** Marquee band under the hero ──────────────────────────────────────── */
  ticker: [
    "Currently building [Company]",
    "Looking for [co-founders · early users · feedback]",
    "Based in [City, Country]",
    "Previously [role] at [Company]",
    "Ask me about [your domain]",
  ],

  /** About ────────────────────────────────────────────────────────────── */
  about: {
    title: "A short version of a long story.",
    lede: "I’m Alok Viraj Jha — a founder who likes turning messy, real-world problems into simple, useful products.",
    paragraphs: [
      "[Replace with the opening of your Reddit post: who you are, where you’re from, and what you care about.]",
      "[Add your background here — what you’ve worked on, what you’ve built, and the lessons that stuck with you.]",
      "[Close with what you’re focused on right now and the kind of people you’d like to meet.]",
    ],
    facts: [
      { label: "Based in", value: "[City, Country]" },
      { label: "Currently", value: "Founder at [Company]" },
      { label: "Previously", value: "[Role] at [Company]" },
      { label: "Ask me about", value: "[Your domain]" },
      { label: "Looking for", value: "[Co-founders · users · feedback]" },
    ] as Fact[],
  },

  /** Work ─────────────────────────────────────────────────────────────── */
  work: {
    title: "Things I’ve built.",
    lede: "A few projects I’m proud of. Each one taught me something the last one didn’t.",
    projects: [
      {
        name: "Project One",
        tagline: "A one-line summary of what it is.",
        description:
          "Replace with two or three sentences: what it does, who it’s for, your role, and the result you’re proudest of.",
        tags: ["Role", "Stack", "Outcome"],
        year: "2025",
        hue: "vermilion",
        links: [
          { label: "Visit site", href: "#" },
          { label: "Case study", href: "#" },
        ],
      },
      {
        name: "Project Two",
        tagline: "A one-line summary of what it is.",
        description:
          "Replace with two or three sentences: what it does, who it’s for, your role, and the result you’re proudest of.",
        tags: ["Role", "Stack", "Outcome"],
        year: "2024",
        hue: "marigold",
        links: [{ label: "Visit site", href: "#" }],
      },
      {
        name: "Project Three",
        tagline: "A one-line summary of what it is.",
        description:
          "Replace with two or three sentences: what it does, who it’s for, your role, and the result you’re proudest of.",
        tags: ["Role", "Stack", "Outcome"],
        year: "2023",
        hue: "teal",
        links: [{ label: "Case study", href: "#" }],
      },
    ] as Project[],
  },

  /** Principles ───────────────────────────────────────────────────────── */
  principles: {
    title: "How I work.",
    lede: "A handful of beliefs I keep coming back to. They shape what I build and how I build it.",
    items: [
      {
        title: "Start with the problem, not the idea.",
        body: "Ideas are cheap and abundant. I spend most of my energy making sure the problem is real, painful, and worth solving before writing a line of code.",
      },
      {
        title: "Ship small, learn fast.",
        body: "A rough thing in real hands beats a polished thing in a deck. I’d rather launch at 70% and iterate with actual users than wait for perfect.",
      },
      {
        title: "Talk to people.",
        body: "Every week I try to have real conversations with the people I’m building for. It’s the cheapest research there is — and the most honest.",
      },
      {
        title: "Play the long game.",
        body: "Trust compounds. I’d rather build slowly with people I respect than quickly with people I don’t.",
      },
    ] as Principle[],
  },

  /** Journey ──────────────────────────────────────────────────────────── */
  journey: {
    title: "The road so far.",
    lede: "Where I’ve been, in rough order. Add or remove milestones as you like.",
    milestones: [
      {
        period: "2025 — Now",
        title: "Founder",
        org: "[Company]",
        body: "What you’re building, who it’s for, and what you’ve learned so far.",
      },
      {
        period: "20XX — 20XX",
        title: "[Previous role]",
        org: "[Company]",
        body: "What you did and the one result that mattered most.",
      },
      {
        period: "20XX — 20XX",
        title: "[Earlier role or education]",
        org: "[School or company]",
        body: "Where the foundations were laid.",
      },
      {
        period: "Earlier",
        title: "Where it started",
        org: "[Hometown / first spark]",
        body: "The part of the story that explains why you do what you do.",
      },
    ] as Milestone[],
  },

  /** Contact ──────────────────────────────────────────────────────────── */
  contact: {
    title: { before: "Let’s build something ", highlight: "worth building." },
    body: "I’m always happy to meet people working on interesting problems — whether you want to collaborate, give feedback, or just say hi. Email is the fastest way to reach me.",
  },
};

export type Site = typeof site;
