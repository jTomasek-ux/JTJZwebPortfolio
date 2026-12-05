export const STUDIO = {
  name: "Kubic Studio",
  mark: "Kubic Studio",
  tagline: "Digital-first design studio",
  lockup: "Kubic Studio",
  copyright: "©2026 All rights reserved",
  founded: "C.2026",
  hero: [
    "Vy navrhujete skvělou architekturu.",
    "My stavíme weby, které ji konečně reflektují.",
  ],
  since: "Since 2024",
  email: "hello@kubic.studio",
  cta: "Zahájit spolupráci",
  workCta: "Vybraná práce",
} as const;

export const NAV = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const NAV_FOOTER = [
  { href: "/", label: "Home" },
  ...NAV,
] as const;

export const SWATCHES = {
  terracotta: "#c45c26",
  brass: "#c4a35a",
  sage: "#6b8f71",
  sky: "#7ba7c9",
  stone: "#8a8178",
  mint: "#71f9a7",
} as const;

export type SwatchName = keyof typeof SWATCHES;

export const PROJECTS = [
  {
    name: "JTomasek",
    field: "Architecture",
    year: "2026",
    services: ["Brand Identity", "Web Design"],
    image: "/images/jtomasekCaseStudy/Main.png",
    swatch: "sage" as const,
  },
  {
    name: "JT Interior",
    field: "Interiors",
    year: "2026",
    services: ["Brand Identity", "Web Design"],
    image: "/images/jt-interiorCaseStudy/main.png",
    swatch: "terracotta" as const,
  },
] as const;

export const SERVICES = [
  { name: "Brand Identity", detail: "Naming, marks, systems", swatch: "brass" as const },
  { name: "Web Design", detail: "Sites, platforms, e-com", swatch: "sky" as const },
  { name: "Art Direction", detail: "Campaigns, look, feel", swatch: "terracotta" as const },
  { name: "Motion", detail: "Film, loops, product", swatch: "sage" as const },
  { name: "Digital Products", detail: "Apps, tools, interfaces", swatch: "stone" as const },
] as const;

export const BELIEFS = {
  eyebrow: "Studio",
  title: "Weby pro ateliéry, které chtějí, aby portfolio prodávalo samo.",
  statement:
    "Jsme Studio Kubic. Sídlíme v Praze a navrhujeme weby výhradně pro architektonické kanceláře a tvoříme funkční weby tak, aby vaše portfolio prodávalo samo.",
} as const;

export const ABOUT = {
  eyebrow: "About",
  title: "Praha. Architektura. Web.",
  lead: "Navrhujeme weby výhradně pro architektonické kanceláře.",
  body: BELIEFS.statement,
  facts: [
    { label: "Location", value: "Praha" },
    { label: "Founded", value: "2024" },
    { label: "Focus", value: "Architecture offices" },
  ],
} as const;

export const WORK_PAGE = {
  eyebrow: "Work",
  title: "Vybraná práce",
  lead: "Dva weby pro ateliéry, které chtějí, aby portfolio prodávalo samo.",
} as const;

export const CONTACT = {
  eyebrow: "Contact",
  title: "Pojďme začít.",
  lead: "Napište nám krátce, na čem pracujete. Ozveme se do několika dní.",
  nameLabel: "Jméno",
  emailLabel: "E-mail",
  messageLabel: "Zpráva",
  submit: "Zahájit spolupráci",
} as const;

export const COLLABORATE = {
  title: "Připraveni začít?",
  body: "Postavíme web, který vaše architektura zaslouží — bez zbytečností.",
} as const;
