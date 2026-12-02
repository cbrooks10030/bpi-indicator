import type { MetadataRoute } from "next";
import { siteUrl, siteVariant } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = siteVariant === "seo" ? [""] : ["", "/terms", "/privacy"];
  return paths.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    changeFrequency: path ? "yearly" : "weekly",
    priority: path ? 0.3 : 1,
  }));
}
