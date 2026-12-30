import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  experimental: {
    // Ship the small stylesheet inside the HTML so nothing blocks first paint.
    inlineCss: true,
  },
};

export default nextConfig;
