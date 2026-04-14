import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Synthly",
};

export default function PrivacyPolicy() {
  return (
    <div className="prose prose-gray max-w-none">
      <Link href="/" className="text-sm text-purple-600 hover:underline mb-8 block">
        ← Back
      </Link>

      <h1 className="text-3xl font-bold mb-1">Privacy Policy</h1>
      <p className="text-gray-400 text-sm mb-10">Last updated: April 14, 2025</p>

      <p className="text-gray-700 mb-8">
        This Privacy Policy describes how Synthly ("we", "us", or "our") collects, uses, and handles your information when you use our mobile application.
      </p>

      <Section title="1. Information We Collect">
        <p>We collect the following information when you use Synthly:</p>
        <ul>
          <li><strong>Email address</strong> — used to create and identify your account.</li>
          <li><strong>Text input</strong> — the text you submit for voice generation. This is sent to OpenAI to produce audio and is stored in our database as part of your generation history.</li>
          <li><strong>Purchase information</strong> — when you buy credits, the transaction is processed by Google Play. We receive a transaction ID and your RevenueCat app user ID to verify and fulfill your purchase. We do not store your payment card details.</li>
          <li><strong>Credit balance and usage</strong> — we store how many credits you have and a history of your generations.</li>
        </ul>
      </Section>

      <Section title="2. How We Use Your Information">
        <ul>
          <li>To create and manage your account.</li>
          <li>To generate voice audio from the text you provide.</li>
          <li>To process and verify in-app purchases and credit your account.</li>
          <li>To show you your generation history.</li>
        </ul>
      </Section>

      <Section title="3. Third-Party Services">
        <p>Synthly uses the following third-party services, each with their own privacy policies:</p>
        <ul>
          <li><strong>OpenAI</strong> — processes your text to generate audio.</li>
          <li><strong>Supabase</strong> — stores your account data and generation history.</li>
          <li><strong>RevenueCat</strong> — manages in-app purchase verification.</li>
          <li><strong>Google Play</strong> — processes payments for in-app purchases.</li>
        </ul>
      </Section>

      <Section title="4. Data Retention">
        <p>
          We retain your account data and generation history for as long as your account is active.
          You can request deletion of your account and associated data at any time by contacting us.
        </p>
      </Section>

      <Section title="5. Children's Privacy">
        <p>
          Synthly is not directed at children under the age of 13. We do not knowingly collect
          personal information from children under 13.
        </p>
      </Section>

      <Section title="6. Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any significant
          changes by updating the date at the top of this page.
        </p>
      </Section>

      <Section title="7. Contact Us">
        <p>
          If you have any questions about this Privacy Policy, please contact us at{" "}
          <a href="mailto:support@synthly.app" className="text-purple-600 hover:underline">
            support@synthly.app
          </a>
          .
        </p>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div className="text-gray-700 space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">{children}</div>
    </div>
  );
}
