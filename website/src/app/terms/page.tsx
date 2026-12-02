import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/config";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } };

// TODO: replace this placeholder with terms reviewed by a lawyer before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p><strong>Placeholder.</strong> These terms are a draft and will be replaced before launch.</p>
      <h2>1. The product</h2>
      <p>{siteConfig.productName} is an educational charting tool for TradingView, sold on a subscription basis by {siteConfig.brand}.</p>
      <h2>2. No financial advice</h2>
      <p>Educational tool only. Not financial advice. Trading involves risk. Past performance does not guarantee future results.</p>
      <h2>3. Subscriptions &amp; cancellation</h2>
      <p>Subscriptions renew automatically until cancelled. Access continues until the end of the paid period.</p>
      <h2>4. License</h2>
      <p>Access is personal and non-transferable. Sharing, reselling or reverse-engineering the indicator is not permitted.</p>
      <h2>5. Contact</h2>
      <p>Questions: {siteConfig.supportEmail}</p>
    </LegalPage>
  );
}
