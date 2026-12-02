import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/config";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

// TODO: replace this placeholder with a reviewed privacy policy before launch.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p><strong>Placeholder.</strong> This policy is a draft and will be replaced before launch.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Your email address, if you subscribe to updates (stored only after you confirm via email).</li>
        <li>Questions you send to the FAQ assistant, processed by a third-party AI provider to generate an answer.</li>
        <li>A one-way hash of your IP address, used only to enforce daily rate limits.</li>
        <li>Cookie-free, aggregate page analytics.</li>
      </ul>
      <h2>What we don&apos;t do</h2>
      <p>We don&apos;t sell your data or use advertising trackers.</p>
      <h2>Contact &amp; deletion</h2>
      <p>To unsubscribe or delete your data, email {siteConfig.supportEmail}.</p>
    </LegalPage>
  );
}
