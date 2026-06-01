// components/About.tsx
import React from "react";
import type { Doctor } from "../types";

const doctors: Doctor[] = [
  {
    initials: "RP",
    name: "Dr. Radhika Pillai",
    specialty: "General Practitioner",
    experience: "14 years exp.",
    color: "var(--accent-light)",
  },
  {
    initials: "AH",
    name: "Dr. Ahmad Hafizi",
    specialty: "Family Medicine Specialist",
    experience: "10 years exp.",
    color: "#E1F5EE",
  },
  {
    initials: "LY",
    name: "Dr. Lim Yee Shan",
    specialty: "Paediatrics",
    experience: "8 years exp.",
    color: "#FAECE7",
  },
  {
    initials: "NK",
    name: "Dr. Norzahra Karim",
    specialty: "Women's Health",
    experience: "9 years exp.",
    color: "#EEEDFE",
  },
];

const features: string[] = [
  "MOH-registered clinic with qualified specialists",
  "MySejahtera and panel insurance accepted",
  "Bilingual consultation (English & Bahasa Malaysia)",
  "Transparent pricing with no hidden fees",
  "Online appointment booking available",
];

const About: React.FC = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      style={{ padding: "100px 5%", background: "var(--cream)" }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        {/* Left: Doctor List Card */}
        <div
          style={{
            background: "#fff",
            borderRadius: 24,
            padding: 36,
            border: "1px solid var(--border)",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              marginBottom: 20,
            }}
          >
            Meet Our Doctors
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {doctors.map((doc) => (
              <div
                key={doc.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: 14,
                  borderRadius: 14,
                  transition: "background 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--accent-light)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {/* Avatar */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: doc.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 15,
                    color: "var(--accent-dark)",
                    flexShrink: 0,
                  }}
                >
                  {doc.initials}
                </div>
                {/* Info */}
                <div>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>
                    {doc.name}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>
                    {doc.specialty} · {doc.experience}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: About Text */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--accent-light)",
              color: "var(--accent-dark)",
              fontSize: 12,
              fontWeight: 500,
              padding: "5px 12px",
              borderRadius: 100,
              marginBottom: 16,
              textTransform: "uppercase",
              letterSpacing: "0.8px",
            }}
          >
            About Us
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            Caring for Families Since 2012
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "var(--muted)",
              lineHeight: 1.7,
              marginBottom: 28,
            }}
          >
            KlinikCare was founded with one mission: to make quality healthcare
            accessible, affordable, and compassionate. We believe everyone
            deserves a doctor they can trust.
          </p>

          {/* Feature checklist */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {features.map((feat) => (
              <div
                key={feat}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  fontSize: 15,
                }}
              >
                <div
                  style={{
                    width: 22,
                    height: 22,
                    background: "var(--accent-light)",
                    borderRadius: 6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                    fontWeight: 700,
                    fontSize: 12,
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  ✓
                </div>
                {feat}
              </div>
            ))}
          </div>

          <button
            onClick={() => scrollTo("#contact")}
            style={{
              marginTop: 32,
              background: "var(--accent)",
              color: "#fff",
              padding: "14px 28px",
              borderRadius: 100,
              fontSize: 15,
              fontWeight: 500,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--accent-dark)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--accent)";
            }}
          >
            Book an Appointment
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
