/** Canonical public origin. Override with NEXT_PUBLIC_SITE_URL (e.g. on Preview deployments). */
export const SITE_URL = (() => {
  const fallback = "https://cbdevstudio.com";
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || fallback);
    return url.protocol === "https:" || url.hostname === "localhost" ? url.origin : fallback;
  } catch {
    return fallback;
  }
})();
