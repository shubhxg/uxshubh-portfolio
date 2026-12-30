/*
 * The site's public address, used for SEO tags, the sitemap and share images.
 * On Vercel this is picked up automatically. For any other host, or to force a
 * custom domain, set NEXT_PUBLIC_SITE_URL (e.g. https://example.com).
 */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (vercel ? `https://${vercel}` : "http://localhost:3000");
