import Link from "next/link";
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/config";

export const metadata: Metadata = { title: "Link expired", robots: { index: false } };

export default function SubscribeErrorPage() {
  return (
    <LegalPage title="That link didn't work">
      <p>The confirmation link is invalid, already used, or older than 48 hours. Please subscribe again from the homepage.</p>
      <p>Still stuck? Email {siteConfig.supportEmail}.</p>
      <p><Link className="underline" href="/#pricing">Back to the homepage</Link></p>
    </LegalPage>
  );
}
