// components/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer
      style={{
        background: "var(--dark)",
        color: "#fff",
        padding: "40px 5%",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 22,
          fontWeight: 700,
          marginBottom: 8,
        }}
      >
        Klinik<span style={{ color: "var(--accent)" }}>Care</span>
      </div>
      <p style={{ fontSize: 13, color: "#888", marginTop: 6 }}>
        No. 12, Jalan Tun Razak, 50400 Kuala Lumpur · ©{" "}
        {new Date().getFullYear()} KlinikCare Sdn Bhd
      </p>
      <p style={{ fontSize: 12, color: "#555", marginTop: 8 }}>Built with ❤️</p>
    </footer>
  );
};

export default Footer;
