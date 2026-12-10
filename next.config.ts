import type { NextConfig } from "next";
import { isPreviewDeployment } from "./src/data/site";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: { qualities: [75, 92] },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    const noindex = { key: "X-Robots-Tag", value: "noindex" };
    return [
      { source: "/:path*", headers: isPreviewDeployment ? [...security, noindex] : security },
      { source: "/documents/:file(CV_Stella_Petrescu_EN_2026\\.pdf|CV_Stella_Petrescu_FR_2026_\\.pdf)", headers: [noindex] },
    ];
  },
  async redirects() {
    return [{ source: "/", has: [{ type: "query", key: "projectsLanguage", value: "fr" }], destination: "/fr", permanent: false }];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
