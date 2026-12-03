import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_QUERY_PARAM,
  localizedPath,
  pickLocale,
  splitLocalePath,
} from "./lib/i18n/config";

/**
 * Language routing.
 *
 * - "/en/…", "/pt/…", "/fr/…" are served as-is.
 * - "/es/…" redirects to the unprefixed URL (Spanish is canonical at "/").
 * - Unprefixed URLs ("/", "/contacto") pick a language for the visitor: their saved choice,
 *   then their browser language, then their country (Vercel's x-vercel-ip-country). Spanish is
 *   served in place; any other language redirects to its prefixed URL.
 * - "?lang=xx" (used by the language switcher) saves the choice in a cookie and redirects to
 *   the clean URL in that language, so the choice sticks on later visits.
 */
export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const { locale: pathLocale, path } = splitLocalePath(url.pathname);

  const requested = url.searchParams.get(LOCALE_QUERY_PARAM);
  if (requested !== null) {
    const target = url.clone();
    target.searchParams.delete(LOCALE_QUERY_PARAM);
    if (!isLocale(requested)) {
      return noStore(NextResponse.redirect(target, 307));
    }
    target.pathname = localizedPath(requested, path);
    const response = noStore(NextResponse.redirect(target, 307));
    response.cookies.set(LOCALE_COOKIE, requested, {
      path: "/",
      maxAge: LOCALE_COOKIE_MAX_AGE,
      sameSite: "lax",
      secure: url.protocol === "https:",
      httpOnly: true,
    });
    return response;
  }

  if (pathLocale === DEFAULT_LOCALE) {
    const target = url.clone();
    target.pathname = path;
    return NextResponse.redirect(target, 308);
  }

  if (pathLocale) return NextResponse.next();

  const locale = pickLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get("accept-language"),
    country: request.headers.get("x-vercel-ip-country"),
  });

  if (locale !== DEFAULT_LOCALE) {
    const target = url.clone();
    target.pathname = localizedPath(locale, path);
    return noStore(NextResponse.redirect(target, 307));
  }

  const target = url.clone();
  target.pathname = `/${DEFAULT_LOCALE}${path === "/" ? "" : path}`;
  const response = NextResponse.rewrite(target);
  // The unprefixed URL may redirect other visitors, so shared caches must not reuse decisions.
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

function noStore(response: NextResponse) {
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  // Pages only: skip the API, Next.js internals and any file with an extension
  // (icons, images, robots.txt, sitemap.xml, opengraph-image.png, …).
  matcher: ["/((?!api/|_next/|_vercel/|.*\\..*).*)"],
};
