"use client";

import { useEffect } from "react";
import { nextStored, readStored, STORAGE_KEY, touchFromLocation } from "../lib/attribution";

/** Records which ad or site brought the visitor, on whichever page they land. Renders nothing. */
export function AttributionCapture() {
  useEffect(() => {
    try {
      const now = Date.now();
      const current = readStored(window.localStorage.getItem(STORAGE_KEY), now);
      const next = nextStored(current, touchFromLocation(window.location.href, document.referrer), now);
      if (next) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be unavailable (private mode, blocked); attribution is optional.
    }
  }, []);
  return null;
}

/** Attribution to send with a lead: the stored touch, or this page's own if nothing is stored. */
export function currentAttribution(): Record<string, string> {
  try {
    const now = Date.now();
    const stored = readStored(window.localStorage.getItem(STORAGE_KEY), now);
    if (stored) return stored.data as Record<string, string>;
    return (touchFromLocation(window.location.href, document.referrer) ?? {}) as Record<string, string>;
  } catch {
    return {};
  }
}
