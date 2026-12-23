import { track as vercelTrack } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type TrackEvent = "whatsapp_click" | "demo_click" | "email_click" | "demo_booked" | "currency_change";

/** The CRM ref code for this visit (from a ?ref= outreach link), kept for the whole visit. */
export function visitRef(): string {
  if (typeof window === "undefined") return "";
  const fromUrl = new URLSearchParams(window.location.search).get("ref")?.slice(0, 64) ?? "";
  try {
    if (fromUrl) sessionStorage.setItem("ref", fromUrl);
    return fromUrl || sessionStorage.getItem("ref") || "";
  } catch {
    return fromUrl;
  }
}

/**
 * Records a conversion event. Sent to Vercel Analytics (custom events need a Pro plan; on Hobby they are dropped)
 * and to Google Analytics when NEXT_PUBLIC_GA_ID is set.
 */
export function track(name: TrackEvent, props: Record<string, string> = {}) {
  const data = { page: window.location.pathname, ...(visitRef() ? { ref: visitRef() } : {}), ...props };
  try {
    vercelTrack(name, data);
  } catch {}
  window.gtag?.("event", name, data);
}
