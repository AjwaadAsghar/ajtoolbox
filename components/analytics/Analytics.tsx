"use client";

import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Script from "next/script";
import { useEffect } from "react";
import { track, visitRef } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Page views (Vercel Analytics, plus Google Analytics if NEXT_PUBLIC_GA_ID is set) and the clicks that matter:
 * WhatsApp, demo buttons, email, and a completed Calendly booking. One listener on the document, so any
 * matching link anywhere on the site is counted without wiring each button.
 */
export function Analytics() {
  useEffect(() => {
    visitRef(); // store the ref as soon as the visit starts

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (!a || !href) return;
      const where = a.dataset.track ?? a.closest("[data-track-area]")?.getAttribute("data-track-area") ?? "";
      const props: Record<string, string> = where ? { where } : {};
      if (href.includes("wa.me/")) track("whatsapp_click", props);
      else if (href.endsWith("#book") || href === "/contact") track("demo_click", props);
      else if (href.startsWith("mailto:")) track("email_click", props);
    };
    // Calendly's embed posts this message when someone books.
    const onMessage = (e: MessageEvent) => {
      if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") track("demo_booked");
    };
    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <>
      <VercelAnalytics />
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
    </>
  );
}
