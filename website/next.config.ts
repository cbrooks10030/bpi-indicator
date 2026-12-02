import type { NextConfig } from "next";
import { siteConfig } from "./src/config";

const isSeo = process.env.NEXT_PUBLIC_SITE_VARIANT === "seo";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets both variants be built/run side by side locally; Vercel uses the default.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // The SEO domain only serves its landing page; everything else lives on the main domain.
  async redirects() {
    if (!isSeo) return [];
    return ["/terms", "/privacy", "/subscribed", "/subscribe-error"].map((source) => ({
      source,
      destination: `${siteConfig.domains.main}${source}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
