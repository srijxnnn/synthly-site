import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Synthly",
};

export default function PrivacyPolicy() {
  return (
    <div>
      <Link href="/" style={{ color: "#F59E0B", fontSize: 13, textDecoration: "none", display: "block", marginBottom: 40 }}>
        ← Back
      </Link>

      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 4 }}>Privacy Policy</h1>
      <p style={{ color: "#666666", fontSize: 13, marginBottom: 40 }}>Last updated: April 14, 2025</p>

      <p style={{ color: "#aaaaaa", marginBottom: 40, lineHeight: 1.8 }}>
        This Privacy Policy describes how Synthly ("we", "us", or "our") collects, uses, and handles
        your information when you use our mobile application.
      </p>

      <Section title="1. Information We Collect">
        <p>We collect the following information when you use Synthly:</p>
        <ul>
          <li><strong style={{ color: "#ffffff" }}>Email address</strong> — used to create and identify your account.</li>
          <li><strong style={{ color: "#ffffff" }}>Text input</strong> — the text you submit for voice generation. This is sent to OpenAI to produce audio and is stored in our database as part of your generation history.</li>
          <li><strong style={{ color: "#ffffff" }}>Purchase information</strong> — when you buy credits, the transaction is processed by Google Play. We receive a transaction ID and your RevenueCat app user ID to verify and fulfill your purchase. We do not store your payment card details.</li>
          <li><strong style={{ color: "#ffffff" }}>Credit balance and usage</strong> — we store how many credits you have and a history of your generations.</li>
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
          <li><strong style={{ color: "#ffffff" }}>OpenAI</strong> — processes your text to generate audio.</li>
          <li><strong style={{ color: "#ffffff" }}>Supabase</strong> — stores your account data and generation history.</li>
          <li><strong style={{ color: "#ffffff" }}>RevenueCat</strong> — manages in-app purchase verification.</li>
          <li><strong style={{ color: "#ffffff" }}>Google Play</strong> — processes payments for in-app purchases.</li>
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
          If you have any questions, contact us at{" "}
          <a href="mailto:support@synthly.app" style={{ color: "#F59E0B", textDecoration: "none" }}>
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
    <div style={{ marginBottom: 36 }}>
      <h2 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, color: "#ffffff" }}>{title}</h2>
      <div style={{
        color: "#aaaaaa",
        lineHeight: 1.8,
        fontSize: 14,
      }}>
        {children}
      </div>
      <style>{`
        ul { padding-left: 20px; margin-top: 8px; }
        li { margin-bottom: 6px; }
      `}</style>
    </div>
  );
}
