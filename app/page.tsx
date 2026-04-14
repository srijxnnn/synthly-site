import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Synthly</h1>
      <p className="text-gray-500 mb-8">AI-powered text-to-speech for Android.</p>
      <ul className="space-y-3">
        <li>
          <Link href="/privacy-policy" className="text-purple-600 hover:underline">
            Privacy Policy
          </Link>
        </li>
        <li>
          <Link href="/terms" className="text-purple-600 hover:underline">
            Terms of Service
          </Link>
        </li>
      </ul>
    </div>
  );
}
