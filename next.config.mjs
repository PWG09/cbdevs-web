// The public site only talks to its own origin (the contact form posts to /api/inquiries;
// Supabase is reached server-side). Google and Meta hosts are allowed only when their
// tags are configured, so an unconfigured deployment keeps the strict policy.
const googleTag = !!(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);
const metaPixel = !!process.env.NEXT_PUBLIC_META_PIXEL_ID;

const google = {
  script: ["https://www.googletagmanager.com", "https://googleads.g.doubleclick.net", "https://www.googleadservices.com"],
  img: [
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://googleads.g.doubleclick.net",
    "https://www.google.com",
    "https://www.google.com.mx",
  ],
  connect: [
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.g.doubleclick.net",
    "https://www.google.com",
    "https://www.google.com.mx",
    "https://www.googleadservices.com",
  ],
  frame: ["https://td.doubleclick.net", "https://www.googletagmanager.com"],
};
const meta = {
  script: ["https://connect.facebook.net"],
  img: ["https://www.facebook.com"],
  connect: ["https://www.facebook.com", "https://connect.facebook.net"],
  frame: [],
};

function sources(kind) {
  return [...(googleTag ? google[kind] : []), ...(metaPixel ? meta[kind] : [])];
}

const frameSources = sources("frame");

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  ["script-src 'self' 'unsafe-inline'", ...sources("script")].join(" "),
  "style-src 'self' 'unsafe-inline'",
  ["img-src 'self' data: blob:", ...sources("img")].join(" "),
  "font-src 'self' data:",
  ["connect-src 'self'", ...sources("connect")].join(" "),
  ...(frameSources.length ? [["frame-src", ...frameSources].join(" ")] : []),
  "upgrade-insecure-requests",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
