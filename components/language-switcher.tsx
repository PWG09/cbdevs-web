import { LOCALE_NAMES, LOCALE_QUERY_PARAM, LOCALES, localizedPath, type Locale } from "../lib/i18n/config";

/**
 * Plain links (no client JS, no prefetch): following one saves the choice in a cookie via the
 * middleware, so the visitor stays in that language on later visits.
 */
export function LanguageSwitcher({ locale, path, label }: { locale: Locale; path: string; label: string }) {
  return (
    <nav className="langs" aria-label={label}>
      <ul>
        {LOCALES.map((option) => (
          <li key={option}>
            <a
              href={`${localizedPath(option, path)}?${LOCALE_QUERY_PARAM}=${option}`}
              hrefLang={option}
              lang={option}
              aria-label={LOCALE_NAMES[option]}
              title={LOCALE_NAMES[option]}
              aria-current={option === locale ? "true" : undefined}
            >
              {option.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
