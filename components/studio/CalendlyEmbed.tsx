"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const CALENDLY_URL = "https://calendly.com/ajwaadasghar/consultation";

/**
 * Inline Calendly booking. UTM tags mark every booking as coming from this site
 * (and which page), so it can be told apart from the same link used elsewhere.
 * They show under "Tracking" on the booking in Calendly and in its exports/webhooks.
 * A `?ref=` code on the page URL (put there by outreach links from the LeadFinder CRM) is passed on as
 * utm_term, so a booking can be matched back to the lead it came from.
 */
export function CalendlyEmbed() {
  const pathname = usePathname();
  const [host, setHost] = useState<string | null>(null);
  const [ref, setRef] = useState("");
  useEffect(() => {
    setHost(window.location.hostname);
    const fromUrl = new URLSearchParams(window.location.search).get("ref")?.slice(0, 64) ?? "";
    // Keep the ref for the visit, so it survives moving from the homepage to the case study and back.
    try {
      if (fromUrl) sessionStorage.setItem("ref", fromUrl);
      setRef(fromUrl || sessionStorage.getItem("ref") || "");
    } catch {
      setRef(fromUrl);
    }
  }, []);

  const params = new URLSearchParams({
    embed_type: "Inline",
    embed_domain: host ?? "",
    hide_gdpr_banner: "1",
    hide_event_type_details: "0",
    utm_source: "ajtoolbox-website",
    utm_medium: "website",
    utm_campaign: "consultation-embed",
    utm_content: pathname === "/" ? "home" : pathname.replace(/^\//, ""),
  });
  if (ref) params.set("utm_term", ref);

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      {host ? (
        <iframe
          src={`${CALENDLY_URL}?${params}`}
          title="Book a free LMS demo with AJ Toolbox"
          loading="lazy"
          className="block h-[680px] w-full"
        />
      ) : (
        <div className="h-[680px]" />
      )}
    </div>
  );
}
