import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Synthly",
  description: "AI-powered text-to-speech for Android.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.className}>
      <body style={{ backgroundColor: "#0D0D0D", color: "#ffffff", minHeight: "100vh" }}>
        <main style={{ maxWidth: 680, margin: "0 auto", padding: "64px 24px" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
