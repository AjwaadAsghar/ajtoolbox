import { LMS_FAQ, PRICING, SECURITY } from "@/components/lms/content";
import { cityList, COUNTRY_PAGES } from "@/lib/countries";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-text summary of the site for AI assistants and AI search (llmstxt.org format).
 * Built from the same content as the pages, so it never drifts from what the site says.
 */
export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.name} sets up a complete learning management system (LMS) for tuition academies, branded as the academy and running on the academy's own hosting and domain. It is the same LMS that Chembridge, a Cambridge O Level, IGCSE and A Level chemistry academy, uses every day at lms.chembridge.org. We currently set up academies in the UAE, Qatar, Oman and Kuwait.

## Pricing

- ${PRICING.price} USD, paid once: half to start and half at go-live.
- No monthly fee and no per-student fees.
- Includes 30 days of support after launch.
- The academy pays its own hosting and domain provider directly, so it owns everything.
- Live in two to four weeks.

What's included:
${PRICING.includes.map((i) => `- ${i}`).join("\n")}

## Features

- Live classes on Zoom: meetings created automatically, one-tap join, attendance taken from Zoom
- Recordings in chapter folders, with autoplay, next and previous, and resume
- Notes, books, topical and yearly past papers
- Timed MCQ tests marked instantly, quizzes and assignments, checked copies returned
- Monthly fees with online payment or bank receipt upload, coupons, waivers and overdue reminders
- Parent portal: attendance, results and fees for each child
- Roles: owner, teachers, teacher's assistants, admin assistants, students and parents
- Excel and PDF exports, works on any phone

## Logins and security

${SECURITY.map(([t, d]) => `- ${t}: ${d}`).join("\n")}

## Pages

- [Home](${absoluteUrl("/")}): the offer, an interactive preview, features, pricing and FAQ
- [Chembridge case study](${absoluteUrl("/work/chembridge-lms")}): the real LMS in use, with screenshots
${COUNTRY_PAGES.map((c) => `- [LMS for tuition centres in ${c.short}](${absoluteUrl(`/lms/${c.slug}`)}): ${cityList(c.cities)}`).join("\n")}
- [Book a demo](${absoluteUrl("/contact")}): a free 20-minute demo on Zoom

## FAQ

${LMS_FAQ.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Contact

- Email: ${site.email}
- Book a demo: ${absoluteUrl("/contact")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
