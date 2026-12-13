function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#F4F6F0",
        borderTop: "1px solid #E2E8DD",
        color: "#1E2B24",
        marginTop: "64px",
        padding: "28px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div>
          <strong style={{ fontSize: "15px", color: "#1A3326" }}>
            HVIS — High Value in Society
          </strong>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: "13px",
              color: "#4A5D52",
            }}
          >
            Membangun lingkungan yang nyaman dimulai dari kita.
          </p>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color: "#64786D",
          }}
        >
          © 2026 HVIS. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;