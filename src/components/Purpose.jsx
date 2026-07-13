import { useEffect, useRef } from 'react';
import { Stethoscope, Brain, ShieldCheck, Handshake } from '@phosphor-icons/react';

const pillars = [
  {
    icon: <Stethoscope size={36} color="#C8922A" weight="regular" />,
    title: 'Compassionate Healthcare',
    desc: 'Delivering accessible, affordable, and dignified healthcare services to every senior citizen in our community.',
    accent: '#C8922A',
    bg: '#FBF0DC',
  },
  {
    icon: <Brain size={36} color="#4A7C59" weight="regular" />,
    title: 'Mental Wellness',
    desc: 'Screening for depression, anxiety, and cognitive decline — with in-house referrals to Psychiatry and Psychology specialists.',
    accent: '#4A7C59',
    bg: '#EBF4EE',
  },
  {
    icon: <ShieldCheck size={36} color="#2C4068" weight="regular" />,
    title: 'Preventive Screening',
    desc: 'Comprehensive geriatric screening covering vitals, blood sugar, fall risk, nutrition, and medication review.',
    accent: '#2C4068',
    bg: '#EDF2FA',
  },
  {
    icon: <Handshake size={36} color="#8B4513" weight="regular" />,
    title: 'Community & Belonging',
    desc: 'Addressing the loneliness and isolation that many seniors face — through group activities, peer support, and social engagement.',
    accent: '#8B4513',
    bg: '#FDF5ED',
  },
];

export default function Purpose() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 100));
      });
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="section" style={{ background: '#FFFFFF' }}>
      <div className="container">

        {/* Heading */}
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Our Purpose</span>
          <div className="gold-line" style={{ margin: '0 auto 20px' }} />
          <h2 style={{ fontFamily: 'DM Serif Display', fontSize: 'clamp(26px,3.5vw,42px)', fontWeight: 600, color: '#1B2B4B', marginBottom: 20 }}>
            Our Guiding Commitment
          </h2>
          {/* The real quote */}
          <blockquote style={{
            fontFamily: 'DM Serif Display', fontStyle: 'italic',
            fontSize: 'clamp(18px,2vw,22px)',
            color: '#4A5568', maxWidth: 640, margin: '0 auto',
            borderLeft: 'none',
            padding: '20px 32px',
            background: '#FAF7F2',
            borderRadius: 12,
            border: '1px solid #E2D9CE',
          }}>
            "Committed to delivering compassionate, accessible, and affordable healthcare to our senior community."
          </blockquote>
        </div>

        {/* Pillars grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 24,
        }}>
          {pillars.map((p, i) => (
            <div key={i} className="fade-up" style={{
              background: p.bg,
              border: '1px solid #E2D9CE',
              borderTop: `4px solid ${p.accent}`,
              borderRadius: 14,
              padding: '32px 28px',
              transition: 'box-shadow 0.25s ease, transform 0.25s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 36px rgba(27,43,75,0.12)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center' }}>{p.icon}</div>
              <h3 style={{
                fontFamily: 'DM Serif Display', fontSize: 20, fontWeight: 600,
                color: '#1B2B4B', marginBottom: 12,
              }}>
                {p.title}
              </h3>
              <p style={{ fontFamily: 'Source Sans 3', fontSize: 15, color: '#4A5568', lineHeight: 1.75 }}>
                {p.desc}//77y
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
