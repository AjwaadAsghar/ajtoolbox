"use client";

import { createContext, useContext, useState } from "react";
import { track } from "@/lib/track";

/**
 * Approximate value of US$1. AED, QAR, OMR, SAR and BHD are pegged to the dollar, so these hold.
 * KWD follows a basket and moves a little: check it now and then.
 */
export const CURRENCIES = {
  USD: { rate: 1, symbol: "$", label: "USD" },
  AED: { rate: 3.6725, symbol: "AED ", label: "AED" },
  QAR: { rate: 3.64, symbol: "QAR ", label: "QAR" },
  OMR: { rate: 0.3845, symbol: "OMR ", label: "OMR" },
  KWD: { rate: 0.307, symbol: "KWD ", label: "KWD" },
} as const;
export type CurrencyCode = keyof typeof CURRENCIES;

const Ctx = createContext<{ code: CurrencyCode; setCode: (c: CurrencyCode) => void }>({ code: "USD", setCode: () => {} });

export function CurrencyProvider({ initial = "USD", children }: { initial?: CurrencyCode; children: React.ReactNode }) {
  const [code, setCode] = useState<CurrencyCode>(initial);
  return <Ctx.Provider value={{ code, setCode }}>{children}</Ctx.Provider>;
}

export const useCurrency = () => useContext(Ctx);

/** Formats a dollar amount in the chosen currency. Whole amounts drop decimals; small ones keep them. */
export function formatIn(code: CurrencyCode, usd: number) {
  const c = CURRENCIES[code];
  const v = usd * c.rate;
  const n = v >= 10 ? Math.round(v).toLocaleString("en-US") : v.toFixed(2);
  return `${c.symbol}${n}`;
}

/** The setup price in the chosen currency, with a switcher. USD is the price; others are shown as "about". */
export function LocalPrice({ usd }: { usd: number }) {
  const { code, setCode } = useCurrency();
  return (
    <div>
      <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="price-amount tabular-nums">
          {code === "USD" ? "" : <span className="price-approx">about </span>}
          {formatIn(code, usd)}
        </span>
        <span className="text-muted">paid once</span>
      </p>
      <p className="price-split mt-4">
        Pay {formatIn(code, usd / 2)} to start, and {formatIn(code, usd / 2)} when you go live.
      </p>
      {code !== "USD" && <p className="mt-1.5 text-sm text-dim">Billed in US dollars: ${(usd / 2).toLocaleString("en-US")} and ${(usd / 2).toLocaleString("en-US")}.</p>}
      <fieldset className="mt-5">
        <legend className="sr-only">Show the price in</legend>
        <div className="seg !flex-nowrap">
          {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
            <label key={c} className="seg-opt !h-8 !px-2.5 !text-sm sm:!px-3">
              <input type="radio" name="currency" value={c} checked={code === c} onChange={() => { setCode(c); track("currency_change", { currency: c }); }} className="sr-only" />
              {CURRENCIES[c].label}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
