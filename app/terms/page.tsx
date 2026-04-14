import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Synthly",
};

export default function Terms() {
  return (
    <div className="prose prose-gray max-w-none">
      <Link href="/" className="text-sm text-purple-600 hover:underline mb-8 block">
        ← Back
      </Link>

      <h1 className="text-3xl font-bold mb-1">Terms of Service</h1>
      <p className="text-gray-400 text-sm mb-10">Last updated: April 14, 2025</p>

      <p className="text-gray-700 mb-8">
        By downloading or using Synthly, you agree to these Terms of Service. Please read them carefully.
      </p>

      <Section title="1. Using the App">
        <p>Synthly is an AI-powered text-to-speech app. You may use it for personal, non-commercial purposes. You agree not to:</p>
        <ul>
          <li>Use the app to generate content that is illegal, harmful, abusive, or violates the rights of others.</li>
          <li>Attempt to reverse engineer, hack, or disrupt the service.</li>
          <li>Use automated tools to abuse the credit system or generation service.</li>
        </ul>
      </Section>

      <Section title="2. Accounts">
        <p>
          You must provide a valid email address to create an account. You are responsible for keeping
          your account secure. We reserve the right to suspend or terminate accounts that violate these terms.
        </p>
      </Section>

      <Section title="3. Credits and Purchases">
        <ul>
          <li>Credits are required to generate voice audio. You receive 50 free credits upon registration.</li>
          <li>Additional credits can be purchased via Google Play as in-app purchases.</li>
          <li><strong>All purchases are final and non-refundable</strong>, except where required by law or Google Play's refund policy.</li>
          <li>Credits have no cash value and cannot be transferred or withdrawn.</li>
          <li>We reserve the right to change credit pricing at any time.</li>
        </ul>
      </Section>

      <Section title="4. Content You Generate">
        <p>
          You own the audio you generate using Synthly. However, you are solely responsible for the
          text you input and the audio produced. You must not use Synthly to generate content that
          impersonates real people without their consent, spreads misinformation, or violates any laws.
        </p>
      </Section>

      <Section title="5. Service Availability">
        <p>
          We strive to keep Synthly available at all times, but we do not guarantee uninterrupted
          access. We may suspend or discontinue the service at any time without notice.
        </p>
      </Section>

      <Section title="6. Disclaimer of Warranties">
        <p>
          Synthly is provided "as is" without warranties of any kind. We do not guarantee that the
          service will be error-free or that generated audio will meet your expectations.
        </p>
      </Section>

      <Section title="7. Limitation of Liability">
        <p>
          To the maximum extent permitted by law, we are not liable for any indirect, incidental,
          or consequential damages arising from your use of Synthly.
        </p>
      </Section>

      <Section title="8. Changes to These Terms">
        <p>
          We may update these Terms of Service at any time. Continued use of the app after changes
          means you accept the new terms.
        </p>
      </Section>

      <Section title="9. Contact">
        <p>
          For any questions about these terms, contact us at{" "}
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
