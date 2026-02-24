import Link from "next/link";

export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid #e5e7eb",
        padding: "14px 16px",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <Link
          href="/"
          style={{
            fontSize: "20px",
            fontWeight: 700,
            textDecoration: "none",
            color: "#111827",
          }}
        >
          Work & Contractor
        </Link>

        <nav style={{ display: "flex", gap: "14px" }}>
          <Link href="/" style={{ textDecoration: "none", color: "#374151" }}>
            Home
          </Link>
          <Link
            href="/projects"
            style={{ textDecoration: "none", color: "#374151" }}
          >
            Projects
          </Link>
          <Link
            href="/contractors"
            style={{ textDecoration: "none", color: "#374151" }}
          >
            Contractors
          </Link>
          <Link href="/login" style={{ textDecoration: "none", color: "#374151" }}>
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
