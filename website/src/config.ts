/**
 * Single source of truth for every swappable value on both sites:
 * domains, checkout links, prices, social handles and contact details.
 * Replace the placeholder values below before launch.
 */
export const siteConfig = {
  brand: "BPI Trades",
  productName: "BPI Fractal Indicator",
  domains: {
    main: "https://bpitrades.com",
    seo: "https://bpifractalindicator.com",
  },
  supportEmail: "support@bpitrades.com",
  social: {
    x: { label: "X", handle: "@bpitrades", url: "https://x.com/bpitrades" },
    youtube: { label: "YouTube", handle: "@bpitrades", url: "https://youtube.com/@bpitrades" },
    discord: { label: "Discord", handle: "BPI Trades Discord", url: "https://discord.gg/REPLACE_ME" },
    tradingview: { label: "TradingView", handle: "bpitrades", url: "https://www.tradingview.com/u/bpitrades/" },
  },
  // TODO: replace with real checkout URLs (Whop, Stripe Payment Links, etc.).
  checkout: {
    monthly: "https://checkout.example.com/bpi-fractal-monthly",
    quarterly: "https://checkout.example.com/bpi-fractal-quarterly",
    yearly: "https://checkout.example.com/bpi-fractal-yearly",
  },
  pricing: [
    {
      id: "monthly",
      name: "Monthly",
      price: 39,
      period: "month",
      note: "Billed every month",
      badge: null,
      highlight: false,
    },
    {
      id: "quarterly",
      name: "Quarterly",
      price: 105,
      period: "quarter",
      note: "Billed every 3 months",
      badge: "Best Value — Save $12",
      highlight: true,
    },
    {
      id: "yearly",
      name: "Yearly",
      price: 315,
      period: "year",
      note: "Billed every 12 months",
      badge: "Save $153",
      highlight: false,
    },
  ],
  ogImages: {
    main: "/og/og-main.png",
    seo: "/og/og-seo.png",
  },
  faqDailyLimit: 20,
} as const;

export type PlanId = keyof typeof siteConfig.checkout;
export const pricingUrl = `${siteConfig.domains.main}/#pricing`;
