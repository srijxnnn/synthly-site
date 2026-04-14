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
      <body className="min-h-screen bg-white text-gray-900">
        <main className="max-w-2xl mx-auto px-6 py-16">{children}</main>
      </body>
    </html>
  );
}
