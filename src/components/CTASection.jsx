import { useEffect, useRef } from 'react';
import { MapPin } from '@phosphor-icons/react';

export default function CTASection({ onApply }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 130));
      });
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: '65',    label: 'Club Members' },
    { value: '2008',  label: 'GDF Founded' },
    { value: '9 May', label: 'Event 2026' },
    { value: 'Free',  label: 'Wellness Programs' },
  ];

  return (
    <section ref={ref} style={{ padding: 'clamp(40px,6vw,80px) clamp(16px,4vw,32px)', background: '#FFFFFF' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <div style={{
          background: 'linear-gradient(135deg, #1B2B4B 0%, #2C4068 60%, #1B3A5C 100%)',
          borderRadius: 24,
          padding: 'clamp(48px, 6vw, 80px) clamp(36px, 6vw, 80px)',
          position: 'relative', overflow: 'hidden',
          textAlign: 'center',
        }}>
          {/* Subtle texture */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.02\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />

          {/* Gold glow */}
          <div style={{
            position: 'absolute', top: '-30%', right: '-10%',
            width: 400, height: 400,
            background: 'radial-gradient(circle, rgba(200,146,42,0.18) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: '-20%', left: '-5%',
            width: 300, height: 300,
            background: 'radial-gradient(circle, rgba(74,124,89,0.12) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 2 }}>

            {/* Label */}
            <div className="fade-up" style={{ marginBottom: 20 }}>
              <span style={{
                fontFamily: 'Source Sans 3', fontSize: 12, fontWeight: 700,
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: '#E8B44A',
              }}>
                Join Our Community
              </span>
            </div>

            {/* Heading */}
            <h2 className="fade-up" style={{
              fontFamily: 'DM Serif Display',
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 700, color: '#FFFFFF',
              lineHeight: 1.2, marginBottom: 10,
            }}>
              Begin Your Wellness Journey
            </h2>
            <h2 className="fade-up" style={{
              fontFamily: 'DM Serif Display',
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 400, fontStyle: 'italic',
              color: '#E8B44A', lineHeight: 1.2, marginBottom: 24,
            }}>
              in Dwarka Today
            </h2>

            {/* Body text */}
            <p className="fade-up" style={{
              fontFamily: 'Source Sans 3', fontSize: 18,
              color: 'rgba(255,255,255,0.72)',
              maxWidth: 560, margin: '0 auto 16px', lineHeight: 1.8,
            }}>
              The Rotary Agewell Centre at Dwarka Sector-17 is open to all senior citizens of Dwarka,
              Janakpuri and nearby localities. Registration opens 1st April 2026.
            </p>

            {/* Address */}
            <div className="fade-up" style={{ marginBottom: 40 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 8, padding: '10px 20px',
              }}>
                <MapPin size={16} color="rgba(255,255,255,0.7)" weight="fill" />
                <span style={{ fontFamily: 'Source Sans 3', fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
                  Plot no-155 C-8, Pocket C, Sector 17, Dwarka, New Delhi — 110078
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="fade-up" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginBottom: 56 }}>
              <button
                onClick={onApply}
                className="btn-primary"
                style={{ border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}
              >
                Apply for Membership
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <a href="tel:+911112345678" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontFamily: 'Source Sans 3', fontWeight: 600, fontSize: 16,
                color: 'rgba(255,255,255,0.85)', padding: '13px 28px',
                borderRadius: 8, border: '1.5px solid rgba(255,255,255,0.3)',
                textDecoration: 'none',
                transition: 'border-color 0.2s ease, color 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#E8B44A'; e.currentTarget.style.color = '#E8B44A'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
              >
                Call Us
              </a>
            </div>

            {/* Stats — horizontal rule style */}
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.12)',
              paddingTop: 32,
              display: 'flex', justifyContent: 'center',
              flexWrap: 'wrap', gap: 0,
            }}>
              {stats.map((s, i) => (
                <div key={s.label} className="cta-stat" style={{
                  textAlign: 'center',
                  padding: '8px 28px',
                  borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.12)' : 'none',
                }}>
                  <div style={{ fontFamily: 'DM Serif Display', fontWeight: 700, fontSize: 28, color: '#E8B44A' }}>
                    {s.value}
                  </div>
                  <div style={{ fontFamily: 'Source Sans 3', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4, letterSpacing: '0.04em' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .cta-stat {
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.08);
            padding: 12px 20px !important;
            width: 50%;
          }
          .cta-stat:nth-child(3), .cta-stat:nth-child(4) {
            border-bottom: none;
          }
        }
      `}</style>
    </section>
  );
}
