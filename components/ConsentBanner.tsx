"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_OPEN_EVENT, readConsent, saveConsent, type ConsentChoice } from "../lib/consent";
import { hasTracking, MARKETING } from "../lib/marketing-config";

/**
 * Asks once whether advertising/analytics cookies may be used. Not modal: the page stays usable.
 * Only rendered when at least one tag is configured.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!hasTracking(MARKETING)) return;
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    setOpen(false);
  }

  return (
    <section className="consentbar" role="region" aria-label="Preferencias de cookies">
      <p>
        Usamos cookies de Google y Meta para medir qué anuncios funcionan y mostrarte publicidad relevante. Puedes
        aceptarlas o rechazarlas; el sitio funciona igual. <Link href="/privacidad">Aviso de privacidad</Link>.
      </p>
      <div className="consentactions">
        <button type="button" className="button secondary" onClick={() => choose("denied")}>Rechazar</button>
        <button type="button" className="button primary" onClick={() => choose("granted")}>Aceptar</button>
      </div>
    </section>
  );
}

/** Footer link that reopens the banner so a visitor can change their mind. */
export function ConsentSettingsLink() {
  // Build-time constant, so server and client render the same thing.
  if (!hasTracking(MARKETING)) return null;
  return (
    <button type="button" className="linkbutton" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      Cookies
    </button>
  );
}
