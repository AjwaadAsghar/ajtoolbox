import type { Tool } from "@/data/tools";
import { absoluteUrl, site } from "@/lib/site";

const GCC = [
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Qatar" },
  { "@type": "Country", name: "Oman" },
  { "@type": "Country", name: "Kuwait" },
];

type Json = Record<string, unknown>;

/** Server-rendered JSON-LD. `<` is escaped so content can't break out of the script tag. */
export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const websiteJsonLd = (): Json => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#organization` },
});

export const toolJsonLd = (tool: Tool): Json => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: tool.name,
  url: absoluteUrl(`/${tool.slug}`),
  description: tool.longDescription,
  applicationCategory: tool.category ?? "UtilitiesApplication",
  operatingSystem: "Any (web browser)",
  browserRequirements: "Requires a modern browser with JavaScript enabled.",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  image: absoluteUrl(`/${tool.slug}/opengraph-image`),
  datePublished: tool.dateAdded,
  author: { "@type": "Person", name: site.author.name, url: site.author.url },
});

export const faqJsonLd = (faq: NonNullable<Tool["faq"]>): Json => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]): Json => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

/** The business behind the site. Referenced by id from the other blocks. */
export const organizationJsonLd = (): Json => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/brand/logo-on-light.png"),
  email: site.email,
  founder: { "@type": "Person", name: site.author.name, url: site.author.url },
  areaServed: GCC,
  knowsAbout: ["Learning management systems", "Online tuition", "Cambridge IGCSE and A Level teaching", "Zoom classes", "Online fee collection"],
  ...(site.whatsapp ? { contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: `+${site.whatsapp}`, availableLanguage: ["English"] } } : {}),
});

/** The offer: an LMS set up for one academy, one-time price. */
export const lmsServiceJsonLd = ({ country, path = "/" }: { country?: string; path?: string } = {}): Json => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(path)}#service`,
  name: country ? `LMS setup for tuition centres in ${country}` : "LMS setup for tuition academies",
  serviceType: "Learning management system setup",
  description:
    "A complete LMS set up under the academy's own name and domain: live Zoom classes with automatic attendance, recordings, notes, past papers, tests, online fees and a parent portal.",
  provider: { "@id": `${site.url}/#organization` },
  areaServed: country ? { "@type": "Country", name: country } : GCC,
  audience: { "@type": "EducationalAudience", educationalRole: "tuition academy" },
  offers: {
    "@type": "Offer",
    price: "1000",
    priceCurrency: "USD",
    description: "One-time setup fee, paid half up front and half at go-live. No monthly fee. Includes 30 days of support.",
    availability: "https://schema.org/InStock",
    url: absoluteUrl(path === "/" ? "/#pricing" : `${path}#pricing`),
  },
});

/** The LMS itself, as software. */
export const lmsSoftwareJsonLd = (): Json => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AJ Toolbox LMS",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web browser, any phone or computer",
  description: site.description,
  featureList: [
    "Live Zoom classes with automatic attendance",
    "Class recordings with autoplay and resume",
    "Notes, books and topical and yearly past papers",
    "Timed MCQ tests marked instantly, quizzes and assignments",
    "Monthly fees with online payment and receipt upload",
    "Parent portal with attendance, results and fees",
    "Roles for owner, teachers, teacher's assistants and admin assistants",
    "Email sign-up with one-time codes and one device per account",
  ],
  offers: { "@type": "Offer", price: "1000", priceCurrency: "USD" },
  provider: { "@id": `${site.url}/#organization` },
});

/** The Chembridge case study as an article about a real project. */
export const caseStudyJsonLd = (): Json => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Chembridge LMS: a case study",
  description: "How Chembridge, a Cambridge chemistry academy, runs its classes, recordings, tests, fees and parents on its own LMS.",
  url: absoluteUrl("/work/chembridge-lms"),
  image: [absoluteUrl("/work/lms/admin-dashboard.jpg"), absoluteUrl("/work/lms/student-dashboard.jpg"), absoluteUrl("/work/lms/student-course.jpg")],
  author: { "@type": "Person", name: site.author.name, url: site.author.url },
  publisher: { "@id": `${site.url}/#organization` },
  about: { "@type": "EducationalOrganization", name: "Chembridge", url: "https://chembridge.org" },
});
