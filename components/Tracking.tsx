"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, readConsent, type ConsentChoice } from "../lib/consent";
import { MARKETING } from "../lib/marketing-config";

type Queue = ((...args: unknown[]) => void) & {
  queue: unknown[];
  callMethod?: (...args: unknown[]) => void;
  push?: unknown;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    _fbq?: unknown;
    __cbdevsTracking?: { google: boolean; meta: boolean };
  }
}

function injectScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

// Google tag with Consent Mode v2: it loads for every visitor but stores no cookies and
// sends only anonymous, cookieless signals until the visitor accepts. That keeps ad
// conversion modelling working without tracking anyone who declined.
function initGoogle(choice: ConsentChoice | null) {
  const ids = [MARKETING.gaId, MARKETING.adsId].filter((id): id is string => !!id);
  if (!ids.length) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js requires the Arguments object itself, not an array copy.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  const state = choice === "granted" ? "granted" : "denied";
  window.gtag("consent", "default", {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });
  window.gtag("set", "ads_data_redaction", true);
  window.gtag("js", new Date());
  for (const id of ids) window.gtag("config", id);
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`);
}

// The Meta pixel sets cookies as soon as it loads, so it is only loaded after consent.
function initMeta() {
  const id = MARKETING.metaPixelId;
  if (!id || window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Queue;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  injectScript("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", id);
  fbq("track", "PageView");
}

function applyChoice(choice: ConsentChoice) {
  const state = choice === "granted" ? "granted" : "denied";
  window.gtag?.("consent", "update", {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });
  if (choice === "granted") {
    if (window.fbq) window.fbq("consent", "grant");
    else initMeta();
  } else {
    window.fbq?.("consent", "revoke");
  }
}

/** Loads the configured ad/analytics tags once per page load. Renders nothing. */
export function Tracking() {
  useEffect(() => {
    const loaded = (window.__cbdevsTracking ??= { google: false, meta: false });
    const choice = readConsent();
    if (!loaded.google) {
      loaded.google = true;
      initGoogle(choice);
    }
    if (choice === "granted" && !loaded.meta) {
      loaded.meta = true;
      initMeta();
    }
    const onChoice = (event: Event) => {
      const detail = (event as CustomEvent<ConsentChoice>).detail;
      if (detail === "granted" || detail === "denied") applyChoice(detail);
    };
    window.addEventListener(CONSENT_EVENT, onChoice);
    return () => window.removeEventListener(CONSENT_EVENT, onChoice);
  }, []);
  return null;
}
