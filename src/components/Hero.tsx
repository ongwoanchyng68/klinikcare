// components/Hero.tsx
import React, { useEffect, useRef } from "react";

interface Stat {
  num: string;
  label: string;
}

const stats: Stat[] = [
  { num: "12+", label: "Years Experience" },
  { num: "8,000+", label: "Patients Served" },
  { num: "6", label: "Specialist Doctors" },
];

const Hero: React.FC = () => {
  // Get direct reference to the hero section for animation
  const heroRef = useRef<HTMLElement>(null);

  // Fade-in animation on mount
  useEffect(() => {
    const el = heroRef.current;
    if (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 100);
    }
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "80px 5% 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background blobs */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(159,225,203,0.2) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-5%",
          left: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(159,225,203,0.13) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* Left: Text Content */}
        <div>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--accent-light)",
              color: "var(--accent-dark)",
              fontSize: 13,
              fontWeight: 500,
              padding: "6px 14px",
              borderRadius: 100,
              marginBottom: 24,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                background: "var(--accent)",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            Trusted Healthcare in Kuala Lumpur
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(38px, 5vw, 58px)",
              fontWeight: 700,
              lineHeight: 1.12,
              marginBottom: 20,
            }}
          >
            Your Health is Our{" "}
            <em style={{ color: "var(--accent)", fontStyle: "normal" }}>
              Priority
            </em>
          </h1>

          {/* Subtext */}
          <p
            style={{
              fontSize: 17,
              fontWeight: 300,
              color: "var(--muted)",
              lineHeight: 1.7,
              marginBottom: 36,
              maxWidth: 440,
            }}
          >
            Comprehensive medical care for you and your family. Our experienced
            doctors are here for you — from routine check-ups to specialist
            consultations.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              onClick={() => scrollTo("#contact")}
              style={{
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
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Book Appointment
            </button>
            <button
              onClick={() => scrollTo("#services")}
              style={{
                background: "transparent",
                color: "var(--dark)",
                padding: "14px 28px",
                borderRadius: 100,
                fontSize: 15,
                fontWeight: 500,
                border: "1.5px solid var(--border)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--dark)";
              }}
            >
              Our Services
            </button>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: 32,
              marginTop: 40,
              paddingTop: 32,
              borderTop: "1px solid var(--border)",
            }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 28,
                    fontWeight: 700,
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Doctor Card */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Floating badge */}
          <div
            style={{
              position: "absolute",
              top: -16,
              right: -16,
              background: "#fff",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "10px 14px",
              fontSize: 12,
              fontWeight: 500,
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              zIndex: 1,
            }}
          >
            <span
              style={{
                color: "var(--accent)",
                fontSize: 18,
                fontWeight: 700,
                display: "block",
              }}
            >
              ✓
            </span>
            Certified Clinic
          </div>

          {/* Card */}
          <div
            style={{
              background: "#fff",
              borderRadius: 24,
              padding: 28,
              border: "1px solid var(--border)",
              maxWidth: 340,
              width: "100%",
              boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                background: "var(--accent-light)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontSize: 20,
                fontWeight: 700,
                color: "var(--accent-dark)",
                marginBottom: 16,
              }}
            >
              DR
            </div>
            <div style={{ fontWeight: 500, fontSize: 16, marginBottom: 4 }}>
              Dr. Radhika Pillai
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>
              General Practitioner · MBBS, MMed
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginTop: 10,
              }}
            >
              <span
                style={{ color: "#F0A500", fontSize: 14, letterSpacing: 1 }}
              >
                ★★★★★
              </span>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>
                4.9 (312 reviews)
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 16,
                padding: 12,
                background: "var(--accent-light)",
                borderRadius: 12,
                fontSize: 13,
                color: "var(--accent-dark)",
                fontWeight: 500,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  background: "var(--accent)",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "pulse 2s infinite",
                }}
              />
              Available Today · Next slot: 2:30 PM
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
