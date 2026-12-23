"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function pushGtmEvent(event: string, details: Record<string, string | undefined>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...details,
  });
}

export default function GtmEventTracker() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const el = target?.closest("a, button");
      if (!el) return;

      const href = el.getAttribute("href")?.trim() || "";
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      const lowerText = text.toLowerCase();
      const lowerHref = href.toLowerCase();

      const explicitEvent = el.getAttribute("data-gtm-event");
      if (explicitEvent) {
        pushGtmEvent(explicitEvent, { link_url: href || undefined, link_text: text || undefined });
        return;
      }

      if (lowerHref.startsWith("tel:")) {
        pushGtmEvent("call_click", {
          phone_number: href.replace(/^tel:/i, ""),
          link_url: href,
          link_text: text || undefined,
        });
        return;
      }

      if (lowerHref.startsWith("mailto:")) {
        pushGtmEvent("email_address_click", {
          email_address: href.replace(/^mailto:/i, ""),
          link_url: href,
          link_text: text || undefined,
        });
        return;
      }

      if (lowerHref.includes("google.com/maps") || lowerHref.includes("maps.google.")) {
        pushGtmEvent("address_click", {
          link_url: href,
          link_text: text || undefined,
        });
        return;
      }

      if (lowerText.includes("schedule an appointment")) {
        pushGtmEvent("schedule_an_appointment_button_click", {
          link_url: href || undefined,
          link_text: "Schedule an Appointment",
        });
        return;
      }

      if (lowerText.includes("book an appointment")) {
        pushGtmEvent("book_an_appointment_button_click", {
          link_url: href || undefined,
          link_text: "Book an Appointment",
        });
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
