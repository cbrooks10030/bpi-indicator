import { siteConfig } from "../config";

export type SiteVariant = "main" | "seo";

export const siteVariant: SiteVariant =
  process.env.NEXT_PUBLIC_SITE_VARIANT === "seo" ? "seo" : "main";

export const siteUrl = siteVariant === "seo" ? siteConfig.domains.seo : siteConfig.domains.main;
