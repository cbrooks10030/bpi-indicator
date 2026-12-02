import Link from "next/link";
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Subscription confirmed", robots: { index: false } };

export default function SubscribedPage() {
  return (
    <LegalPage title="You're subscribed">
      <p>Thanks for confirming your email. You&apos;ll hear from us when something new ships.</p>
      <p><Link className="underline" href="/">Back to the homepage</Link></p>
    </LegalPage>
  );
}
