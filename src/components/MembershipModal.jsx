import { useState, useEffect } from "react";
import {
  X,
  User,
  Phone,
  MapPin,
  CalendarBlank,
  EnvelopeSimple,
  CheckCircle,
} from "@phosphor-icons/react";

// This modal is shown when "Apply for Membership" is clicked anywhere on the site.
// Props:
//   isOpen  — boolean, controls visibility
//   onClose — function to close the modal

export default function MembershipModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    address: "",
    message: "",
  });

  // Close on Escape key press
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);
  }

  function handleClose() {
    onClose();
    setTimeout(() => setSubmitted(false), 300);
  }

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        onClick={handleClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2000,
          background: "rgba(15, 23, 40, 0.65)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
        }}
      />

      {/* ── Modal panel ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Apply for Membership"
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 2001,
          width: "92%",
          maxWidth: 560,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#FAF7F2",
          borderRadius: 16,
          boxShadow: "0 32px 80px rgba(15,23,40,0.35)",
          border: "1px solid #E2D9CE",
        }}
      >
        {/* ── Gold top accent ── */}

        {/* ── Header ── */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            padding: "28px 32px 20px",
            borderBottom: "1px solid #E2D9CE",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "Source Sans 3",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C8922A",
                marginBottom: 6,
              }}
            >
              Rotary Agewell Centre
            </p>
            <h2
              style={{
                fontFamily: "DM Serif Display",
                fontSize: 26,
                fontWeight: 400,
                color: "#1B2B4B",
                margin: 0,
              }}
            >
              Apply for Membership
            </h2>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            style={{
              background: "none",
              border: "1px solid #E2D9CE",
              borderRadius: 8,
              padding: 6,
              cursor: "pointer",
              color: "#718096",
              marginTop: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.15s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#F2EDE4";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "none";
            }}
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: "28px 32px 32px" }}>
          {/* Success state */}
          {submitted ? (
            <div style={{ textAlign: "center", padding: "32px 0" }}>
              <CheckCircle
                size={56}
                color="#4A7C59"
                weight="fill"
                style={{ marginBottom: 16 }}
              />
              <h3
                style={{
                  fontFamily: "DM Serif Display",
                  fontSize: 22,
                  color: "#1B2B4B",
                  marginBottom: 10,
                }}
              >
                Application Received!
              </h3>
              <p
                style={{
                  fontFamily: "Source Sans 3",
                  fontSize: 16,
                  color: "#4A5568",
                  lineHeight: 1.7,
                  maxWidth: 360,
                  margin: "0 auto 28px",
                }}
              >
                Thank you for applying. Our team at the Rotary Agewell Centre
                will contact you shortly.
              </p>
              <button
                onClick={handleClose}
                style={{
                  fontFamily: "Source Sans 3",
                  fontWeight: 600,
                  fontSize: 15,
                  background: "#1B2B4B",
                  color: "#fff",
                  padding: "12px 28px",
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                }}
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Row 1: Name + Age */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <Field
                  label="Full Name"
                  name="name"
                  type="text"
                  placeholder="e.g. Ramesh Verma"
                  icon={<User size={16} color="#C8922A" />}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <Field
                  label="Age"
                  name="age"
                  type="number"
                  placeholder="e.g. 65"
                  icon={<CalendarBlank size={16} color="#C8922A" />}
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Row 2: Phone + Email */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <Field
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="e.g. 98765 43210"
                  icon={<Phone size={16} color="#C8922A" />}
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
                <Field
                  label="Email (Optional)"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  icon={<EnvelopeSimple size={16} color="#C8922A" />}
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              {/* Row 3: Address */}
              <div style={{ marginBottom: 16 }}>
                <Field
                  label="Residential Address"
                  name="address"
                  type="text"
                  placeholder="e.g. Sector 17, Dwarka, New Delhi"
                  icon={<MapPin size={16} color="#C8922A" />}
                  value={form.address}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Row 4: Message */}
              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "Source Sans 3",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#4A5568",
                    marginBottom: 6,
                    letterSpacing: "0.03em",
                  }}
                >
                  Any health concerns or questions? (Optional)
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell us about any specific needs or questions..."
                  style={{
                    width: "100%",
                    fontFamily: "Source Sans 3",
                    fontSize: 15,
                    color: "#1B2B4B",
                    background: "#FFFFFF",
                    border: "1px solid #E2D9CE",
                    borderRadius: 8,
                    padding: "10px 14px",
                    resize: "vertical",
                    outline: "none",
                    transition: "border-color 0.2s ease",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#C8922A";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#E2D9CE";
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  fontFamily: "Source Sans 3",
                  fontWeight: 600,
                  fontSize: 16,
                  background: "#1B2B4B",
                  color: "#FFFFFF",
                  padding: "14px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#C8922A";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#1B2B4B";
                }}
              >
                Submit Application
              </button>

              {/* Disclaimer */}
              <p
                style={{
                  fontFamily: "Source Sans 3",
                  fontSize: 12,
                  color: "#9CA3AF",
                  textAlign: "center",
                  marginTop: 14,
                  lineHeight: 1.6,
                }}
              >
                By submitting, you agree that the Rotary Agewell Centre may
                contact you regarding your membership.
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

// ── Reusable form field ────────────────────────────────────
function Field({
  label,
  name,
  type,
  placeholder,
  icon,
  value,
  onChange,
  required,
}) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontFamily: "Source Sans 3",
          fontSize: 13,
          fontWeight: 600,
          color: "#4A5568",
          marginBottom: 6,
          letterSpacing: "0.03em",
        }}
      >
        {label} {required && <span style={{ color: "#C8922A" }}>*</span>}
      </label>
      <div style={{ position: "relative" }}>
        <span
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          {icon}
        </span>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          style={{
            width: "100%",
            fontFamily: "Source Sans 3",
            fontSize: 15,
            color: "#1B2B4B",
            background: "#FFFFFF",
            border: "1px solid #E2D9CE",
            borderRadius: 8,
            padding: "10px 14px 10px 36px",
            outline: "none",
            transition: "border-color 0.2s ease",
            boxSizing: "border-box",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#C8922A";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#E2D9CE";
          }}
        />
      </div>
    </div>
  );
}
