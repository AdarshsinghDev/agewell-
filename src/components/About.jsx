import { useEffect, useRef } from 'react';
import { Hospital, Handshake, CheckCircle, UsersThree, ShieldCheck, Brain, PersonSimpleRun } from '@phosphor-icons/react';

function StatCard({ value, label, icon }) {
  return (
    <div style={{
      background: '#FFFFFF',
      border: '1px solid #E2D9CE',
      borderRadius: 14,
      padding: '24px 20px',
      textAlign: 'center',
      boxShadow: '0 2px 12px rgba(27,43,75,0.07)',
      transition: 'box-shadow 0.25s ease, transform 0.25s ease',
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(27,43,75,0.13)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(27,43,75,0.07)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>{icon}</div>
      <div style={{ fontFamily: 'DM Serif Display', fontWeight: 700, fontSize: 30, color: '#C8922A', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontFamily: 'Source Sans 3', fontSize: 13, color: '#718096', marginTop: 6, fontWeight: 500, letterSpacing: '0.03em' }}>
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up, .fade-left, .fade-right')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 110));
      });
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const checkItems = [
    { icon: <ShieldCheck size={18} color="#C8922A" weight="fill" />, text: 'Comprehensive Geriatric Screening for all registered members' },
    { icon: <Brain size={18} color="#C8922A" weight="fill" />,       text: 'Mental Health & Cognitive Screening — depression, dementia risk' },
    { icon: <PersonSimpleRun size={18} color="#C8922A" weight="regular" />, text: 'Group Activities — chair exercise, balance training, memory games' },
    { icon: <Hospital size={18} color="#C8922A" weight="fill" />,    text: 'Wheelchair-accessible, elder-friendly infrastructure near Delhi Metro' },
  ];

  return (
    <section id="about" ref={ref} className="section" style={{ background: '#FAF7F2' }}>
      <div className="container">

        {/* Section label */}
        <div className="fade-up" style={{ marginBottom: 56 }}>
          <span className="section-label">Our Story</span>
          <div className="gold-line" />
          <h2 style={{ fontFamily: 'DM Serif Display', fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 600, color: '#1B2B4B', maxWidth: 560 }}>
            About the Rotary Agewell Centre
          </h2>
        </div>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 64, alignItems: 'start',
        }}>

          {/* LEFT */}
          <div>
            <p className="fade-left" style={{ fontSize: 17, color: '#4A5568', lineHeight: 1.85, marginBottom: 18 }}>
              The <strong style={{ color: '#1B2B4B' }}>Global Development Foundation (GDF)</strong>, in association
              with the <strong style={{ color: '#1B2B4B' }}>Rotary Club of Delhi Janak</strong>, is pleased to
              announce the commencement of a Senior Citizen Wellness Centre in Dwarka Sector-17.
            </p>
            <p className="fade-left" style={{ fontSize: 17, color: '#4A5568', lineHeight: 1.85, marginBottom: 18 }}>
              The Rotary Club of Delhi Janak, part of Rotary District 3011 (Charter: 13 June 1990), has
              65 members actively engaged in Healthcare, Education, Environment, and Mental Health projects.
            </p>
            <p className="fade-left" style={{ fontSize: 17, color: '#4A5568', lineHeight: 1.85, marginBottom: 32 }}>
              GDF, established in 2008, launched the Agewell Centre in 2013 — inaugurated by
              <strong style={{ color: '#1B2B4B' }}> Shri Gulab Singh, MLA Dwarka</strong> — with a commitment
              to improving quality of life for the elderly population of Dwarka and nearby localities.
            </p>

            {/* Check list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {checkItems.map((item, i) => (
                <div key={i} className="fade-left" style={{
                  display: 'flex', alignItems: 'flex-start', gap: 14,
                  padding: '14px 18px',
                  background: '#FFFFFF',
                  border: '1px solid #E2D9CE',
                  borderLeft: '4px solid #C8922A',
                  borderRadius: '0 10px 10px 0',
                  boxShadow: '0 1px 6px rgba(27,43,75,0.06)',
                }}>
                  <span style={{ flexShrink: 0, marginTop: 2 }}>{item.icon}</span>
                  <span style={{ fontFamily: 'Source Sans 3', fontSize: 15, color: '#1B2B4B', fontWeight: 500 }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            {/* Image */}
            <div className="fade-right" style={{
              borderRadius: 16, overflow: 'hidden',
              boxShadow: '0 16px 48px rgba(27,43,75,0.16)',
              marginBottom: 28, position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80"
                alt="Senior citizens at Agewell"
                style={{ width: '100%', height: 320, objectFit: 'cover', display: 'block' }}
              />
              {/* Caption badge */}
              <div style={{
                position: 'absolute', bottom: 16, left: 16, right: 16,
                background: 'rgba(27,43,75,0.85)',
                backdropFilter: 'blur(8px)',
                borderRadius: 10, padding: '10px 16px',
              }}>
                <div style={{
                  fontFamily: 'DM Serif Display', fontStyle: 'italic',
                  fontSize: 13, color: '#E8B44A',
                }}>
                  Inaugurated by Shri Gulab Singh, MLA Dwarka
                </div>
              </div>
            </div>

            {/* Stats 2×2 grid */}
            <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <StatCard icon={<Hospital size={28} color="#C8922A" weight="fill" />} value="2008" label="GDF Founded" />
              <StatCard icon={<Handshake size={28} color="#C8922A" weight="regular" />} value="2013" label="Agewell Started" />
              <StatCard icon={<UsersThree size={28} color="#C8922A" weight="regular" />} value="65"   label="Club Members" />
              <StatCard icon={<CheckCircle size={28} color="#4A7C59" weight="fill" />} value="Free"  label="Community Programs" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
