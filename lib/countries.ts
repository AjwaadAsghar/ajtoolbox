import type { CurrencyCode } from "@/components/home/Currency";

export type CountryPage = {
  slug: string;
  /** As it reads mid-sentence: "in the UAE". */
  name: string;
  short: string;
  cities: string[];
  currency: CurrencyCode;
  curricula: string;
  payments: string;
  faq: { question: string; answer: string }[];
};

export const COUNTRY_PAGES: CountryPage[] = [
  {
    slug: "uae",
    name: "the UAE",
    short: "UAE",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman"],
    currency: "AED",
    curricula: "IGCSE, A Level, IB, CBSE and American curriculum",
    payments: "Parents pay fees online in dirhams, by card, through a gateway that works in the UAE, such as Stripe or Telr.",
    faq: [
      {
        question: "Can parents in the UAE pay fees in dirhams?",
        answer: "Yes. We connect a payment gateway that works in the UAE, such as Stripe or Telr, so parents pay by card in AED and the money goes straight to your academy's account.",
      },
      {
        question: "We teach IGCSE, A Level and CBSE students. Does that work?",
        answer: "Yes. Courses, batches and tests are set up the way your academy runs them, so you can run several curricula and boards side by side.",
      },
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    short: "Qatar",
    cities: ["Doha", "Al Rayyan", "Al Wakrah", "Lusail"],
    currency: "QAR",
    curricula: "IGCSE, A Level, IB and CBSE",
    payments: "Parents pay fees online in riyals through a gateway that works in Qatar, such as Tap or SkipCash.",
    faq: [
      {
        question: "Can parents in Qatar pay fees online in riyals?",
        answer: "Yes. We connect a payment gateway that works in Qatar, such as Tap or SkipCash, so parents pay in QAR and the money goes straight to your academy's account.",
      },
      {
        question: "We teach several curricula. Does that work?",
        answer: "Yes. Courses, batches and tests are set up the way your academy runs them, so IGCSE, A Level, IB and CBSE students can all be on the same LMS.",
      },
    ],
  },
  {
    slug: "oman",
    name: "Oman",
    short: "Oman",
    cities: ["Muscat", "Seeb", "Sohar", "Salalah"],
    currency: "OMR",
    curricula: "IGCSE, A Level, IB and CBSE",
    payments: "Parents pay fees online in rials through a gateway that works in Oman, such as Thawani or Tap.",
    faq: [
      {
        question: "Can parents in Oman pay fees online in rials?",
        answer: "Yes. We connect a payment gateway that works in Oman, such as Thawani or Tap, so parents pay in OMR and the money goes straight to your academy's account.",
      },
      {
        question: "We teach several curricula. Does that work?",
        answer: "Yes. Courses, batches and tests are set up the way your academy runs them, so different curricula and boards can run side by side.",
      },
    ],
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    short: "Kuwait",
    cities: ["Kuwait City", "Hawalli", "Salmiya", "Farwaniya"],
    currency: "KWD",
    curricula: "IGCSE, A Level, IB, CBSE and American curriculum",
    payments: "Parents pay fees online in dinars, including by KNET, through a gateway that works in Kuwait, such as MyFatoorah or Tap.",
    faq: [
      {
        question: "Can parents in Kuwait pay fees with KNET?",
        answer: "Yes. We connect a payment gateway that works in Kuwait, such as MyFatoorah or Tap, so parents can pay in KWD by KNET or card and the money goes straight to your academy's account.",
      },
      {
        question: "We teach several curricula. Does that work?",
        answer: "Yes. Courses, batches and tests are set up the way your academy runs them, so different curricula and boards can run side by side.",
      },
    ],
  },
];

export const countryPage = (slug: string) => COUNTRY_PAGES.find((c) => c.slug === slug);

/** "Dubai, Abu Dhabi, Sharjah and Ajman" */
export const cityList = (cities: string[]) => `${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}`;
