import Link from "next/link";

export default function Home() {
  return (
    <div>
      <p style={{ color: "#F59E0B", fontSize: 11, letterSpacing: 6, textTransform: "uppercase", marginBottom: 12 }}>
        AI Voice Generator
      </p>
      <h1 style={{ fontSize: 48, fontWeight: 700, letterSpacing: -1, marginBottom: 8 }}>Synthly</h1>
      <p style={{ color: "#666666", marginBottom: 48 }}>Turn text into voice instantly.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <NavLink href="/privacy-policy">Privacy Policy</NavLink>
        <NavLink href="/terms">Terms of Service</NavLink>
      </div>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      style={{
        display: "block",
        backgroundColor: "#1A1A1A",
        color: "#ffffff",
        padding: "16px 20px",
        borderRadius: 10,
        textDecoration: "none",
        fontSize: 15,
        fontWeight: 500,
      }}
    >
      {children} <span style={{ color: "#666666" }}>→</span>
    </Link>
  );
}
