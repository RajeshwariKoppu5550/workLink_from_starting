export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #e5e7eb",
        marginTop: "40px",
        padding: "20px 16px",
        fontSize: "14px",
        color: "#6b7280",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} Work & Contractor. All rights reserved.
        </p>

        <div style={{ display: "flex", gap: "14px" }}>
          <a href="/about" style={{ color: "inherit", textDecoration: "none" }}>
            About
          </a>
          <a href="/contact" style={{ color: "inherit", textDecoration: "none" }}>
            Contact
          </a>
          <a href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
