// components/ContactForm.tsx
import React, { useState } from "react";
import type { AppointmentForm, FormErrors, ContactInfo } from "../types";

// ─── Contact details data ─────────────────────────────────────────────────────
const contactDetails: ContactInfo[] = [
  {
    icon: "📍",
    label: "Address",
    value: "No. 12, Jalan Tun Razak, 50400 Kuala Lumpur",
  },
  { icon: "📞", label: "Phone", value: "03-2222 8888" },
  { icon: "⏰", label: "Hours", value: "Mon–Sat 8am–9pm · Sun 9am–3pm" },
  { icon: "💬", label: "WhatsApp", value: "+60 12-345 6789" },
];

const serviceOptions: string[] = [
  "General Consultation",
  "Vaccination",
  "Lab & Diagnostics",
  "Chronic Disease Care",
  "Child Health",
  "Women's Health",
];

// ─── Initial empty form state ─────────────────────────────────────────────────
const initialForm: AppointmentForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  datetime: "",
  notes: "",
};

// ─── Validation function ──────────────────────────────────────────────────────
const validate = (form: AppointmentForm): FormErrors => {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(form.email))
    errors.email = "Enter a valid email";
  if (!form.service) errors.service = "Please select a service";
  return errors;
};

// ─── Reusable input style ─────────────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  background: "#fff",
  border: "1px solid var(--border)",
  borderRadius: 10,
  padding: "12px 14px",
  fontSize: 15,
  color: "var(--dark)",
  outline: "none",
  width: "100%",
  fontFamily: "var(--font-body)",
  transition: "border-color 0.2s",
};

// ─── Main Component ───────────────────────────────────────────────────────────
const ContactForm: React.FC = () => {
  const [form, setForm] = useState<AppointmentForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Generic change handler — works for input, select, and textarea
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async () => {
    // Run validation first
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    // Simulated API call — replace with real EmailJS later
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setLoading(false);
    setSubmitted(true);
    setForm(initialForm);

    // Hide success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" style={{ padding: "100px 5%", background: "#fff" }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "start",
        }}
      >
        {/* ── Left: Contact Info ── */}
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
            Get In Touch
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            Book Your Appointment Today
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "var(--muted)",
              lineHeight: 1.7,
              marginBottom: 36,
            }}
          >
            Fill in the form and we'll confirm your slot within 2 hours during
            operating hours.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {contactDetails.map((item) => (
              <div
                key={item.label}
                style={{ display: "flex", alignItems: "center", gap: 14 }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: "var(--accent-light)",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--muted)",
                      marginBottom: 2,
                    }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: 15 }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div
          style={{
            background: "var(--cream)",
            border: "1px solid var(--border)",
            borderRadius: 24,
            padding: 36,
          }}
        >
          {/* Row: Name + Phone */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginBottom: 16,
            }}
          >
            <div>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: 6,
                }}
              >
                Full Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ahmad Bin Ali"
                style={{
                  ...inputStyle,
                  borderColor: errors.name ? "#E53E3E" : "var(--border)",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) =>
                  (e.target.style.borderColor = errors.name
                    ? "#E53E3E"
                    : "var(--border)")
                }
              />
              {errors.name && (
                <span
                  style={{
                    fontSize: 12,
                    color: "#E53E3E",
                    marginTop: 4,
                    display: "block",
                  }}
                >
                  {errors.name}
                </span>
              )}
            </div>
            <div>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: 6,
                }}
              >
                Phone Number
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="012-345 6789"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            </div>
          </div>

          {/* Email */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--muted)",
                display: "block",
                marginBottom: 6,
              }}
            >
              Email Address *
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@email.com"
              style={{
                ...inputStyle,
                borderColor: errors.email ? "#E53E3E" : "var(--border)",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) =>
                (e.target.style.borderColor = errors.email
                  ? "#E53E3E"
                  : "var(--border)")
              }
            />
            {errors.email && (
              <span
                style={{
                  fontSize: 12,
                  color: "#E53E3E",
                  marginTop: 4,
                  display: "block",
                }}
              >
                {errors.email}
              </span>
            )}
          </div>

          {/* Service */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--muted)",
                display: "block",
                marginBottom: 6,
              }}
            >
              Service Needed *
            </label>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              style={{
                ...inputStyle,
                borderColor: errors.service ? "#E53E3E" : "var(--border)",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) =>
                (e.target.style.borderColor = errors.service
                  ? "#E53E3E"
                  : "var(--border)")
              }
            >
              <option value="">Select a service...</option>
              {serviceOptions.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {errors.service && (
              <span
                style={{
                  fontSize: 12,
                  color: "#E53E3E",
                  marginTop: 4,
                  display: "block",
                }}
              >
                {errors.service}
              </span>
            )}
          </div>

          {/* Date & Time */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--muted)",
                display: "block",
                marginBottom: 6,
              }}
            >
              Preferred Date & Time
            </label>
            <input
              name="datetime"
              type="datetime-local"
              value={form.datetime}
              onChange={handleChange}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
            />
          </div>

          {/* Notes */}
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--muted)",
                display: "block",
                marginBottom: 6,
              }}
            >
              Additional Notes (optional)
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any symptoms or notes for the doctor..."
              style={{ ...inputStyle, minHeight: 90, resize: "none" }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%",
              background: loading ? "var(--muted)" : "var(--accent)",
              color: "#fff",
              borderRadius: 100,
              padding: 15,
              fontSize: 15,
              fontWeight: 500,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!loading)
                e.currentTarget.style.background = "var(--accent-dark)";
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.background = "var(--accent)";
            }}
          >
            {loading ? "Sending..." : "Confirm Appointment →"}
          </button>

          {/* Success Message */}
          {submitted && (
            <div
              style={{
                marginTop: 14,
                background: "var(--accent-light)",
                color: "var(--accent-dark)",
                borderRadius: 12,
                padding: "14px 18px",
                fontSize: 14,
                fontWeight: 500,
                textAlign: "center",
              }}
            >
              ✓ Appointment request sent! We'll WhatsApp you within 2 hours to
              confirm.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
