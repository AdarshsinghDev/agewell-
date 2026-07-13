import { useEffect, useRef } from 'react';
import { PersonSimpleRun, Stethoscope, Brain, Wheelchair, Pill, UsersThree } from '@phosphor-icons/react';

const services = [
  {
    icon: <PersonSimpleRun size={28} color="#C8922A" />,
    title: 'Group Activities & Health Promotion',
    color: '#C8922A',
    bg: '#FBF0DC',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=75',
    points: [
      'Gentle chair-based exercise & mobility sessions',
      'Balance and fall-prevention training',
      'Cognitive stimulation and memory games',
      'Relaxation and breathing sessions',
    ],
  },
  {
    icon: <Stethoscope size={28} color="#2C4068" />,
    title: 'Comprehensive Geriatric Screening',
    color: '#2C4068',
    bg: '#EDF2FA',
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=75',
    points: [
      'Vital parameters (BP, pulse, SpO₂, weight)',
      'Blood sugar screening (as indicated)',
      'Fall risk & functional status (ADL/IADL)',
      'Nutritional risk & medication review',
    ],
  },
  {
    icon: <Brain size={28} color="#4A7C59" />,
    title: 'Mental Health & Cognitive Screening',
    color: '#4A7C59',
    bg: '#EBF4EE',
    img: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500&q=75',
    points: [
      'Depression and anxiety screening',
      'Memory & cognitive screening (orientation, recall)',
      'Dementia risk identification',
      'Caregiver stress screening',
    ],
  },
  {
    icon: <Wheelchair size={28} color="#8B4513" />,
    title: 'Accessibility & Elder-Friendly Infrastructure',
    color: '#8B4513',
    bg: '#FDF5ED',
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&q=75',
    points: [
      'Wheelchair-accessible premises',
      'Supportive seating and waiting area',
      'Clear signage and guidance support',
      'Barrier-free entry — close to Delhi Metro',
    ],
  },
  {
    icon: <Pill size={28} color="#6B5B95" />,
    title: 'Health Education Talks',
    color: '#6B5B95',
    bg: '#F3F0FA',
    img: 'https://images.unsplash.com/photo-1532635241-17e820acc59f?w=500&q=75',
    points: [
      'Nutrition and diabetes care talks',
      'Joint care and eye care education',
      'Caregiver guidance sessions',
      'Healthy ageing workshops',
    ],
  },
  {
    icon: <UsersThree size={28} color="#B5451B" />,
    title: 'Emotional Well-Being & Support Groups',
    color: '#B5451B',
    bg: '#FEF0EC',
    img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&q=75',
    points: [
      'Emotional well-being assessment',
      'Peer support and social groups',
      'Referral to Psychiatry/Psychology specialists',
      'In-house specialist care within the Centre',
    ],
  },
];

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 80));
      });
    }, { threshold: 0.06 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={ref} className="section" style={{ background: '#FFFFFF' }}>
      <div className="container">

        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: 56 }}>
          <span className="section-label">Services & Specialties</span>
          <div className="gold-line" />
          <h2 style={{ fontFamily: 'DM Serif Display', fontSize: 'clamp(26px,3.5vw,42px)', fontWeight: 600, color: '#1B2B4B', maxWidth: 560 }}>
            What We Offer
          </h2>
          <p style={{ fontFamily: 'Source Sans 3', fontSize: 17, color: '#4A5568', maxWidth: 580, marginTop: 12, lineHeight: 1.75 }}>
            Integrated programs combining preventive screening, group engagement, and psychosocial care
            to enhance the health, independence, and quality of life of senior citizens.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
          {services.map((s, i) => (
            <div key={i} className="fade-up" style={{
              background: '#FFFFFF', border: '1px solid #E2D9CE',
              borderRadius: 16, overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(27,43,75,0.07)',
              transition: 'box-shadow 0.25s ease, transform 0.25s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 16px 44px rgba(27,43,75,0.13)'; e.currentTarget.style.transform = 'translateY(-5px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(27,43,75,0.07)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {/* Image */}
              <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                <img src={s.img} alt={s.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
                />
                {/* Color overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `linear-gradient(180deg, transparent 40%, ${s.color}55 100%)`,
                }} />
                {/* Icon badge */}
                <div style={{
                  position: 'absolute', top: 16, left: 16,
                  width: 52, height: 52, borderRadius: 12,
                  background: 'rgba(250,247,242,0.95)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(27,43,75,0.15)',
                }}>
                  {s.icon}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '24px 26px 28px', background: s.bg }}>
                <div style={{ width: 32, height: 3, background: s.color, borderRadius: 2, marginBottom: 14 }} />
                <h3 style={{
                  fontFamily: 'DM Serif Display', fontSize: 18, fontWeight: 600,
                  color: '#1B2B4B', marginBottom: 14,
                }}>
                  {s.title}
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {s.points.map((pt, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <span style={{ color: s.color, fontWeight: 700, fontSize: 14, flexShrink: 0, marginTop: 2 }}>—</span>
                      <span style={{ fontFamily: 'Source Sans 3', fontSize: 14, color: '#4A5568', lineHeight: 1.6 }}>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
