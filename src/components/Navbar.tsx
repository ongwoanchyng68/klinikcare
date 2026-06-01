// components/Navbar.tsx
import React, { useState, useEffect } from "react";
import type { NavLink } from "../types";

const links: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Our Doctors", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.color = "var(--accent)";
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.color = "var(--muted)";
  };

  const handleBtnEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.background = "var(--accent-dark)";
  };

  const handleBtnLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.background = "var(--accent)";
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(253,250,245,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 5%",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.06)" : "none",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          Klinik<span style={{ color: "var(--accent)" }}>Care</span>
        </div>

        {/* Nav Links */}
        <ul style={{ display: "flex", gap: 32, listStyle: "none" }}>
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--muted)",
                  transition: "color 0.2s",
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}

        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "#contact")}
          onMouseEnter={handleBtnEnter}
          onMouseLeave={handleBtnLeave}
          style={{
            background: "var(--accent)",
            color: "#fff",
            padding: "10px 22px",
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 500,
            transition: "background 0.2s",
          }}
        >
          Book Appointment
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
