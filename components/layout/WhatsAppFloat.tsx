"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { visitRef } from "@/lib/track";

/**
 * A WhatsApp button that stays in the corner once you scroll past the hero. Hidden when no number is set
 * (NEXT_PUBLIC_WHATSAPP). If the visitor came from a CRM outreach link, the ref goes into the message so the
 * chat can be matched to the lead.
 */
export function WhatsAppFloat({ text = "Hi, I'd like to see a demo of the LMS for my academy." }: { text?: string }) {
  const [shown, setShown] = useState(false);
  const [ref, setRef] = useState("");

  useEffect(() => {
    setRef(visitRef());
    const onScroll = () => setShown(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!site.whatsapp) return null;
  const message = ref ? `${text} (ref ${ref})` : text;

  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener"
      className="wa-float"
      data-hidden={!shown}
      data-track="floating"
      aria-label="Chat with us on WhatsApp"
      tabIndex={shown ? 0 : -1}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
