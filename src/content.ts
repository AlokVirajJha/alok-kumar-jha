/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this one file to update the whole site.
 *
 *  Copy is based on Alok's "About me" post (r/founder). The only remaining
 *  placeholders are the e-mail address and the LinkedIn / X links (marked
 *  with "#") — fill those in below. Delete an entry from any array to remove
 *  it from the page; the layout adapts automatically.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };
export type Fact = { label: string; value: string };
export type Belief = { title: string; body: string };
export type Milestone = { period: string; title: string; org: string; body: string };
export type Hue = "vermilion" | "marigold" | "green";
export type IconName = "people" | "helmet" | "factory";
export type FocusArea = {
  title: string;
  summary: string;
  description: string;
  tags: string[];
  hue: Hue;
  icon: IconName;
};
export type Social = Link & { handle?: string };

export const site = {
  /** Identity ─────────────────────────────────────────────────────────── */
  name: "Alok Viraj Jha",
  firstName: "Alok",
  initials: "AVJ",
  role: "Political & social activist",
  location: "Jamshedpur, Jharkhand, India",
  /** Used in <title>, Open Graph, etc. */
  description:
    "Alok Viraj Jha — BJP activist and political leader from Jamshedpur, Jharkhand. Public service, workers' welfare and community development, with an engineer's grounding in industry.",
  /** TODO: real e-mail address. */
  email: "hello@example.com",
  /** Optional portrait. Drop a file in /public (e.g. /portrait.jpg) and set it here. Leave empty to show the monogram tile. */
  portrait: "",
  /** Copyright year shown in the footer (a constant — the page is fully static/prerendered). */
  year: 2026,

  /** Links ────────────────────────────────────────────────────────────── */
  reddit: {
    label: "Read my Reddit intro",
    href: "https://www.reddit.com/r/founder/comments/1y5tejp/about_me_alok_viraj_jha/",
  },
  socials: [
    { label: "LinkedIn", href: "#", handle: "" },
    { label: "X / Twitter", href: "#", handle: "" },
  ] as Social[],

  nav: [
    { label: "About", href: "#about" },
    { label: "Focus areas", href: "#focus" },
    { label: "Beliefs", href: "#beliefs" },
    { label: "Journey", href: "#journey" },
  ] as Link[],

  /** Hero ─────────────────────────────────────────────────────────────── */
  hero: {
    eyebrow: "BJP activist · Political leader · Jamshedpur",
    headline: {
      before: "Public service, ",
      highlight: "workers’ welfare",
      after: " and a stronger Jamshedpur.",
    },
    sub: "I’m Alok Viraj Jha — a political and social activist from Jamshedpur, Jharkhand, associated with the Tata Power Workers’ Union, with a Mechatronics diploma from NTTF and shop-floor experience at Tata Motors.",
    primaryCta: { label: "Get in touch", href: "#contact" },
    secondaryCta: { label: "What I work on", href: "#focus" },
    /** Rotating sticker text (upper-case, ~33 characters to fill the ring). */
    badge: "JAMSHEDPUR • JHARKHAND • INDIA • ",
    /** Small sticky note on the portrait tile. */
    sticker: { label: "Based in", value: "Jamshedpur, Jharkhand" },
  },

  /** Marquee band under the hero ──────────────────────────────────────── */
  ticker: [
    "Jamshedpur, Jharkhand",
    "BJP activist & political leader",
    "Tata Power Workers’ Union",
    "Diploma in Mechatronics · NTTF",
    "Public service · Workers’ welfare · Community development",
    "Kaizen & manufacturing at Tata Motors",
  ],

  /** About ────────────────────────────────────────────────────────────── */
  about: {
    title: "A short version of a long story.",
    lede: "I’m Alok Viraj Jha — a political and social activist from Jamshedpur, working on public service, grassroots engagement and workers’ welfare.",
    paragraphs: [
      "I am from Jamshedpur, Jharkhand, and a BJP activist and political leader, actively involved in political, social and community-related activities. My interests lie in public service, grassroots-level engagement, workers’ welfare and the issues concerning the development of my community.",
      "I am also associated with the Tata Power Workers’ Union — a connection that holds particular significance for my family. I am the son of Late Raja Ram Jha (S. N. Jha), one of the founding members of the Tata Power Union. Growing up with this legacy has given me an appreciation for workers’ representation, collective welfare and the importance of trade unions in protecting employees’ interests.",
      "On the professional and technical front, I have pursued a Diploma in Mechatronics from the Nettur Technical Training Foundation (NTTF), with a specialisation covering Electrical and Electronics Engineering. My industrial exposure includes experience at Tata Motors, Jamshedpur, where I gained practical familiarity with technical production, manufacturing processes, machine operations and Kaizen practices.",
    ],
    interests: [
      "Politics and grassroots political engagement",
      "Workers’ rights and trade union activities",
      "Industrial development and labour welfare",
      "Public service and community development",
      "Engineering, manufacturing and technology",
      "The social and industrial development of Jamshedpur and Jharkhand",
    ],
    facts: [
      { label: "Based in", value: "Jamshedpur, Jharkhand, India" },
      { label: "Role", value: "BJP activist & political leader" },
      { label: "Associated with", value: "Tata Power Workers’ Union" },
      { label: "Education", value: "Diploma in Mechatronics, NTTF" },
      { label: "Industry", value: "Tata Motors, Jamshedpur" },
      { label: "Family", value: "Son of Late Raja Ram Jha (S. N. Jha), founding member, Tata Power Union" },
    ] as Fact[],
  },

  /** Focus areas ──────────────────────────────────────────────────────── */
  focus: {
    title: "What I work on.",
    lede: "Three areas where I spend my time and energy — in politics, in the union, and in industry.",
    areas: [
      {
        icon: "people",
        hue: "vermilion",
        title: "Politics & grassroots engagement",
        summary: "BJP activist and political leader.",
        description:
          "Actively involved in political, social and community-related activities — public service, grassroots-level engagement and the issues concerning the development of my community.",
        tags: ["Public service", "Community", "Leadership"],
      },
      {
        icon: "helmet",
        hue: "marigold",
        title: "Workers’ welfare & trade unions",
        summary: "Associated with the Tata Power Workers’ Union.",
        description:
          "Carrying forward my father’s legacy — Late Raja Ram Jha (S. N. Jha) was a founding member of the Tata Power Union — with a focus on workers’ representation, collective welfare and labour welfare.",
        tags: ["Tata Power Union", "Collective welfare", "Representation"],
      },
      {
        icon: "factory",
        hue: "green",
        title: "Engineering, manufacturing & industry",
        summary: "Diploma in Mechatronics · NTTF.",
        description:
          "Specialised in Electrical and Electronics Engineering, with shop-floor experience at Tata Motors, Jamshedpur — technical production, manufacturing processes, machine operations and Kaizen.",
        tags: ["Mechatronics", "Manufacturing", "Kaizen"],
      },
    ] as FocusArea[],
  },

  /** Beliefs ──────────────────────────────────────────────────────────── */
  beliefs: {
    title: "What guides me.",
    lede: "The convictions behind the work — shaped by family, by the factory floor, and by the city I call home.",
    items: [
      {
        title: "Public service starts at the grassroots.",
        body: "Real change begins at the ground level — listening to people, understanding the issues that concern them, and working on the development of the community.",
      },
      {
        title: "Workers deserve strong representation.",
        body: "Growing up in a union household taught me the value of collective welfare, and of trade unions in protecting employees’ interests.",
      },
      {
        title: "Industry and welfare go hand in hand.",
        body: "Industrial development and labour welfare are two sides of the same coin for a city like Jamshedpur.",
      },
      {
        title: "Keep learning from people.",
        body: "Every conversation — on the ground, on the shop floor, or online — is a chance to exchange perspectives, learn from others and take part in meaningful discussion.",
      },
    ] as Belief[],
  },

  /** Journey ──────────────────────────────────────────────────────────── */
  journey: {
    title: "The road so far.",
    lede: "From a union household in Jamshedpur, to the shop floor, and into public life.",
    milestones: [
      {
        period: "Roots",
        title: "Growing up in Jamshedpur",
        org: "A union legacy",
        body: "Son of Late Raja Ram Jha (S. N. Jha), one of the founding members of the Tata Power Union — a legacy of workers’ representation and collective welfare.",
      },
      {
        period: "Education",
        title: "Diploma in Mechatronics",
        org: "Nettur Technical Training Foundation (NTTF)",
        body: "Specialisation covering Electrical and Electronics Engineering.",
      },
      {
        period: "Industry",
        title: "Industrial experience",
        org: "Tata Motors, Jamshedpur",
        body: "Practical familiarity with technical production, manufacturing processes, machine operations and Kaizen practices.",
      },
      {
        period: "Present",
        title: "Political & social activist",
        org: "BJP · Tata Power Workers’ Union",
        body: "Actively involved in political, social and community-related activities — public service, workers’ welfare and community development.",
      },
    ] as Milestone[],
  },

  /** Contact ──────────────────────────────────────────────────────────── */
  contact: {
    title: { before: "Let’s work together ", highlight: "for Jamshedpur." },
    body: "I’m always open to connecting with people who care about politics, industry, employment, technology and current affairs — or who want to work on the development of our community. Email is the fastest way to reach me.",
  },
};

export type Site = typeof site;
