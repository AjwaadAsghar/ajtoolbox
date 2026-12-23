/**
 * Global site config.
 */
export const site = {
  name: "AJ Toolbox",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ajtoolbox.com").replace(/\/$/, ""),
  tagline: "Your academy's own LMS.",
  description:
    "AJ Toolbox sets up a complete LMS for tuition academies, under your own name and domain: live Zoom classes with automatic attendance, recordings, tests, online fees and a parent portal.",
  author: {
    name: "Ajwaad Asghar",
    studio: "AJ Toolbox",
    url: "https://ajwaadasghar.com",
  },
  email: "ajwaadasghar@gmail.com",
  /** WhatsApp number in international format, digits only (e.g. "971501234567"). Empty hides every WhatsApp button. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, ""),
  twitterHandle: undefined as string | undefined,
  locale: "en_US",
  // Bump when you edit /privacy.
  privacyLastUpdated: "2026-10-01",
} as const;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const mainNav = [
  { href: "/#preview", label: "Try it" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/work/chembridge-lms", label: "Chembridge" },
] as const;

/** wa.me link with an optional prefilled message, or null when no number is set. */
export const whatsappUrl = (text = "Hi, I'd like to see a demo of the LMS for my academy.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;

export const footerNav = [
  { href: "/work/chembridge-lms", label: "LMS case study" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
] as const;
