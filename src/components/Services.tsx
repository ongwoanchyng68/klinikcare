// components/Services.tsx
import React, { useEffect, useRef } from "react";
import type { Service } from "../types";

const services: Service[] = [
  {
    icon: "🩺",
    title: "General Consultation",
    description:
      "Everyday illnesses, health concerns, and medical certificates handled by experienced GPs.",
  },
  {
    icon: "💉",
    title: "Vaccinations",
    description:
      "Full vaccination programs for children and adults including travel immunisation packages.",
  },
  {
    icon: "🔬",
    title: "Lab & Diagnostics",
    description:
      "On-site blood tests, urine analysis, and rapid diagnostic tests with same-day results.",
  },
  {
    icon: "❤️",
    title: "Chronic Disease Care",
    description:
      "Ongoing management of diabetes, hypertension, asthma, and other long-term conditions.",
  },
  {
    icon: "👶",
    title: "Child Health",
    description:
      "Paediatric consultations, growth monitoring, and school health screenings for all ages.",
  },
  {
    icon: "🌙",
    title: "Extended Hours",
    description:
      "Open Mon–Sat 8am–9pm and Sunday 9am–3pm. Walk-ins welcome with minimal wait times.",
  },
];

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll animation — cards fade in when they enter the viewport
  useEffect(() => {
    // Intersection Observer to trigger fade-in when service cards come into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 },
    );

    const cards = sectionRef.current?.querySelectorAll(".service-card");
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ padding: "100px 5%", background: "#fff" }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ marginBottom: 52 }}>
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
            What We Offer
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              marginBottom: 16,
              maxWidth: 520,
            }}
          >
            Comprehensive Care for Every Need
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "var(--muted)",
              maxWidth: 480,
              lineHeight: 1.7,
            }}
          >
            From preventive care to chronic disease management, we provide a
            full range of medical services under one roof.
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card"
              style={{
                background: "var(--cream)",
                border: "1px solid var(--border)",
                borderRadius: 20,
                padding: 28,
                transition: "all 0.25s ease",
                opacity: 0,
                transform: "translateY(30px)",
                transitionDelay: `${index * 0.05}s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 16px 40px rgba(29,158,117,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--accent-light)",
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  marginBottom: 18,
                }}
              >
                {service.icon}
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 500, marginBottom: 8 }}>
                {service.title}
              </h3>
              <p
                style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
