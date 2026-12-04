"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_LOCALE, localizedPath, splitLocalePath } from "../../lib/i18n/config";
import { getDictionary } from "../../lib/i18n/dictionaries";

// not-found pages receive no route params, so the language comes from the visible URL.
export default function NotFound() {
  const locale = splitLocalePath(usePathname() || "/").locale ?? DEFAULT_LOCALE;
  const t = getDictionary(locale);
  return (
    <main className="contactpage">
      <div className="contactwrap notfound">
        <div>
          <div className="eyebrow">404</div>
          <h1>{t.notFound.title}</h1>
          <p>{t.notFound.text}</p>
          <Link className="button primary" href={localizedPath(locale, "/")}>{t.notFound.home}</Link>
        </div>
      </div>
    </main>
  );
}
