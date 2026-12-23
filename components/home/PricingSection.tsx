import Link from "next/link";
import { PRICING } from "@/components/lms/content";
import { type CurrencyCode, CurrencyProvider, LocalPrice } from "./Currency";
import { PriceCalculator } from "./PriceCalculator";

/** "Pay once. It's yours." Shared by the homepage and the country pages, which open it in their own currency. */
export function PricingSection({ currency = "USD" }: { currency?: CurrencyCode }) {
  return (
    <section id="pricing" className="container-x mt-32 scroll-mt-20 sm:mt-40" data-track-area="pricing">
      <div className="mb-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 className="h-section">Pay once. It&apos;s yours.</h2>
        <p className="max-w-md text-lg leading-relaxed text-muted">
          One setup fee. No monthly fee to us and no per-student fees. It runs on your own hosting and domain, so you own all of it.
        </p>
      </div>
      <CurrencyProvider initial={currency}>
        <div className="price-card grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="p-8 sm:p-11">
            <p className="font-medium">One-time setup</p>
            <LocalPrice usd={PRICING.usd} />
            <ul className="mt-9 space-y-3.5">
              {PRICING.includes.map((item) => (
                <li key={item} className="flex gap-3 leading-snug">
                  <svg className="price-tick" viewBox="0 0 40 32" aria-hidden="true">
                    <path d="M3 17 C 8 21, 11 25, 14 29 C 20 18, 28 9, 37 3" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="#book" className="btn-primary">
                Book a 20-minute demo
              </Link>
              <p className="text-sm text-dim">Large new features are quoted before any work starts.</p>
            </div>
          </div>
          <div className="border-t border-line bg-ink/70 p-8 sm:p-11 lg:border-l lg:border-t-0">
            <PriceCalculator />
          </div>
        </div>
      </CurrencyProvider>
    </section>
  );
}
