import { useEffect, useRef } from "react";
import HeroBG from "../assets/images/hero-background.jpg";
import { ArrowRight } from "@phosphor-icons/react";

export default function Hero({ onApply }) {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll(".fade-up");
    els?.forEach((el, i) =>
      setTimeout(() => el.classList.add("in"), 100 + i * 150),
    );
  }, []);

  return (
    <section
      ref={ref}
      className="hero-section"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        paddingTop: 72,
      }}
    >
      {/* LEFT PANEL */}
      <div
        className="hero-text-panel"
        style={{
          background: '#FAF7F2',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'clamp(40px, 5vw, 72px)',
          position: 'relative',
        }}
      >
        {/* Rotary gold accent bar — left edge */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "15%",
            bottom: "15%",
            width: 4,
            background:
              "linear-gradient(to bottom, transparent, #C8922A 30%, #C8922A 70%, transparent)",
          }}
        />

        {/* Partner line */}
        <div className="fade-up" style={{ marginBottom: 32 }}>
          <p
            style={{
              fontFamily: "Source Sans 3",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C8922A",
              margin: 0,
            }}
          >
            Rotary Club of Delhi Janak &nbsp;·&nbsp; GDF
          </p>
        </div>

        {/* Main heading */}
        <div className="fade-up" style={{ marginBottom: 24 }}>
          <h1
            className="hero-heading"
            style={{
              fontFamily: 'DM Serif Display',
              fontSize: 'clamp(44px, 5.5vw, 80px)',
              fontWeight: 400,
              color: '#1B2B4B',
              lineHeight: 1.0,
              margin: 0,
            }}
          >
            Rotary Agewell
          </h1>
          <h1
            className="hero-heading"
            style={{
              fontFamily: 'DM Serif Display',
              fontStyle: 'italic',
              fontSize: 'clamp(44px, 5.5vw, 80px)',
              fontWeight: 400,
              color: '#C8922A',
              lineHeight: 1.05,
              margin: 0,
            }}
          >
            Centre
          </h1>
        </div>

        {/* Horizontal rule */}
        <div
          className="fade-up"
          style={{
            width: 64,
            height: 2,
            background: "#1B2B4B",
            marginBottom: 24,
          }}
        />

        {/* Description */}
        <p
          className="fade-up"
          style={{
            fontFamily: "Source Sans 3",
            fontSize: 17,
            fontWeight: 400,
            color: "#4A5568",
            lineHeight: 1.8,
            maxWidth: 420,
            marginBottom: 40,
          }}
        >
          A dedicated Senior Citizen Wellness Centre at Dwarka Sector-17, New
          Delhi. Compassionate, accessible, and affordable healthcare for our
          senior community.
        </p>

        {/* Venue + Date — plain text, no chips */}
        <div className="fade-up" style={{ marginBottom: 40 }}>
          <table
            style={{ borderCollapse: "collapse", fontFamily: "Source Sans 3" }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#C8922A",
                    paddingRight: 20,
                    paddingBottom: 10,
                    verticalAlign: "top",
                    whiteSpace: "nowrap",
                  }}
                >
                  Venue
                </td>
                <td
                  style={{
                    fontSize: 15,
                    color: "#1B2B4B",
                    fontWeight: 500,
                    lineHeight: 1.5,
                    paddingBottom: 10,
                  }}
                >
                  Plot no-155 C-8, Pocket C, Sector 17
                  <br />
                  Dwarka, New Delhi — 110078
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#C8922A",
                    paddingRight: 20,
                    verticalAlign: "top",
                    whiteSpace: "nowrap",
                  }}
                >
                  Event Date
                </td>
                <td
                  style={{
                    fontSize: 15,
                    color: "#1B2B4B",
                    fontWeight: 500,
                  }}
                >
                  9th May 2026
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* CTA button */}
        <div className="fade-up">
          <button
            onClick={onApply}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontFamily: 'Source Sans 3', fontWeight: 600, fontSize: 15,
              color: '#FFFFFF', background: '#1B2B4B',
              padding: '14px 32px', borderRadius: 4, border: 'none',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              cursor: 'pointer', transition: 'background 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#C8922A'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#1B2B4B'; }}
          >
            Apply for Membership
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Stats row */}
        <div
          className="fade-up hero-stats-row"
          style={{
            marginTop: 56, paddingTop: 24,
            borderTop: '1px solid #E2D9CE',
            display: 'flex', gap: 32, flexWrap: 'wrap',
          }}
        >
          {[
            { value: "65", label: "Club Members" },
            { value: "2008", label: "GDF Founded" },
            { value: "9 May", label: "Launch 2026" },
          ].map((s, i) => (
            <div key={i}>
              <div
                style={{
                  fontFamily: "DM Serif Display",
                  fontSize: 28,
                  color: "#1B2B4B",
                  lineHeight: 1,
                  marginBottom: 4,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontFamily: "Source Sans 3",
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#C8922A",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="hero-photo-panel" style={{ position: 'relative', overflow: 'hidden' }}>
        <img
          src={HeroBG}
          alt="Senior citizens at Agewell Wellness Centre"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 25%",
            display: "block",
          }}
        />

        {/* Small caption tag — bottom-left corner of photo */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 24,
            background: "rgba(250,247,242,0.92)",
            backdropFilter: "blur(6px)",
            borderLeft: "3px solid #C8922A",
            padding: "10px 16px",
          }}
        >
          <p
            style={{
              fontFamily: "Source Sans 3",
              fontSize: 12,
              fontWeight: 600,
              color: "#1B2B4B",
              letterSpacing: "0.04em",
              margin: 0,
            }}
          >
            Senior Citizen Wellness Centre
          </p>
          <p
            style={{
              fontFamily: "Source Sans 3",
              fontSize: 11,
              color: "#718096",
              margin: 0,
              marginTop: 2,
            }}
          >
            Dwarka, New Delhi
          </p>
        </div>
      </div>

      {/* Mobile: show photo at top, stack vertically */}
      <style>{`
        @media (max-width: 860px) {
          .hero-section {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .hero-photo-panel {
            height: 260px !important;
            order: -1;
          }
          .hero-text-panel {
            padding: 32px 24px !important;
          }
          .hero-heading {
            font-size: 42px !important;
          }
          .hero-stats-row {
            gap: 20px !important;
            margin-top: 32px !important;
          }
        }
        @media (max-width: 480px) {
          .hero-heading { font-size: 36px !important; }
          .hero-text-panel { padding: 24px 20px !important; }
        }
      `}</style>
    </section>
  );
}
