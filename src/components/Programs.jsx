import { useEffect, useRef } from 'react';
import Marquee from 'react-fast-marquee';
import { PersonSimpleRun, Barbell, Brain, Wind, Leaf, ChatCircleDots, UsersThree, Eye } from '@phosphor-icons/react';

// Marquee chips — program types
const chips = [
  { icon: <PersonSimpleRun size={22} />, name: 'Chair-Based Exercise',      sub: 'Group Sessions' },
  { icon: <Barbell size={22} />,         name: 'Balance & Fall Prevention',  sub: 'Registered Members' },
  { icon: <Brain size={22} />,           name: 'Memory & Cognitive Games',   sub: 'Mental Wellness' },
  { icon: <Wind size={22} />,            name: 'Relaxation & Breathing',     sub: 'Stress Relief' },
  { icon: <Leaf size={22} />,            name: 'Nutrition Talks',             sub: 'Health Education' },
  { icon: <ChatCircleDots size={22} />,  name: 'Emotional Support Groups',   sub: 'Well-being' },
  { icon: <UsersThree size={22} />,      name: 'Caregiver Guidance',          sub: 'Family Sessions' },
  { icon: <Eye size={22} />,             name: 'Eye & Joint Care',           sub: 'Health Education' },
];

// Real timeline
const timeline = [
  {
    period: '1 Mar – 31 Mar 2026',
    title: 'Operational & Infrastructure Readiness',
    desc: 'Setting up the Agewell Centre at Dwarka Sector-17 with accessible, elder-friendly infrastructure.',
    step: '01',
  },
  {
    period: '1st April 2026 onwards',
    title: 'Inviting Members & Registration',
    desc: 'Open registration for senior citizens of Dwarka, Janakpuri and nearby localities.',
    step: '02',
  },
  {
    period: '3rd May 2026 (Sunday)',
    title: 'Launch Date',
    desc: 'Official inauguration of the Rotary Agewell Centre, Dwarka Sector-17.',
    step: '03',
    highlight: true,
  },
  {
    period: '9th May 2026',
    title: 'Community Event',
    desc: 'Main community event and membership drive at Plot no-155 C-8, Pocket C, Sector 17, Dwarka.',
    step: '04',
  },
  {
    period: 'Ongoing',
    title: 'Regular Programs',
    desc: 'Geriatric screening, mental health sessions, group activities, and health education talks.',
    step: '05',
  },
  {
    period: 'On Referral',
    title: 'Specialist Care',
    desc: 'Patients needing further care referred to Psychiatry/Psychology specialists within the Centre.',
    step: '06',
  },
];

function MarqueeChip({ icon, name, sub }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 12,
      background: '#FFFFFF', border: '1px solid #E2D9CE',
      borderLeft: '3px solid #C8922A',
      borderRadius: 10, padding: '12px 20px', marginRight: 16,
      flexShrink: 0, boxShadow: '0 2px 8px rgba(27,43,75,0.07)',
    }}>
      <span style={{ color: '#C8922A', display: 'flex', alignItems: 'center' }}>{icon}</span>
      <div>
        <div style={{ fontFamily: 'Source Sans 3', fontWeight: 600, fontSize: 14, color: '#1B2B4B', whiteSpace: 'nowrap' }}>
          {name}
        </div>
        <div style={{ fontFamily: 'Source Sans 3', fontSize: 12, color: '#718096', whiteSpace: 'nowrap' }}>
          {sub}
        </div>
      </div>
    </div>
  );
}

export default function Programs() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 90));
      });
    }, { threshold: 0.06 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="programs" ref={ref} className="section" style={{ background: '#FAF7F2' }}>
      <div className="container">

        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: 48 }}>
          <span className="section-label">Timeline & Programs</span>
          <div className="gold-line" />
          <h2 style={{ fontFamily: 'DM Serif Display', fontSize: 'clamp(26px,3.5vw,42px)', fontWeight: 600, color: '#1B2B4B', maxWidth: 540 }}>
            Our Journey & Activity Programs
          </h2>
          <p style={{ fontFamily: 'Source Sans 3', fontSize: 17, color: '#4A5568', maxWidth: 560, marginTop: 12, lineHeight: 1.75 }}>
            From infrastructure setup to launch — and the ongoing programs that serve our senior community every day.
          </p>
        </div>
      </div>

      {/* Marquee strip */}
      <div style={{ marginBottom: 64, paddingTop: 8 }}>
        <Marquee speed={35} gradient={false} pauseOnHover>
          {chips.map((c, i) => <MarqueeChip key={i} {...c} />)}
        </Marquee>
      </div>

      {/* Timeline grid */}
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {timeline.map((item, i) => (
            <div key={i} className="fade-up" style={{
              background: item.highlight ? '#1B2B4B' : '#FFFFFF',
              border: `1px solid ${item.highlight ? '#C8922A' : '#E2D9CE'}`,
              borderRadius: 14, padding: '28px 26px',
              boxShadow: item.highlight ? '0 12px 36px rgba(27,43,75,0.22)' : '0 2px 10px rgba(27,43,75,0.07)',
              transition: 'box-shadow 0.25s ease, transform 0.25s ease',
              position: 'relative', overflow: 'hidden',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = item.highlight ? '0 20px 48px rgba(27,43,75,0.3)' : '0 10px 32px rgba(27,43,75,0.12)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = item.highlight ? '0 12px 36px rgba(27,43,75,0.22)' : '0 2px 10px rgba(27,43,75,0.07)'; }}
            >
              {/* Step number watermark */}
              <div style={{
                position: 'absolute', top: -8, right: 16,
                fontFamily: 'DM Serif Display', fontSize: 72, fontWeight: 700,
                color: item.highlight ? 'rgba(200,146,42,0.15)' : 'rgba(27,43,75,0.06)',
                lineHeight: 1, userSelect: 'none',
              }}>
                {item.step}
              </div>

              {/* Period badge */}
              <div style={{
                display: 'inline-block',
                background: item.highlight ? '#C8922A' : '#FBF0DC',
                color: item.highlight ? '#FFFFFF' : '#8B5E1A',
                borderRadius: 6, padding: '4px 12px', marginBottom: 16,
                fontFamily: 'Source Sans 3', fontSize: 12, fontWeight: 700,
                letterSpacing: '0.06em',
              }}>
                {item.period}
              </div>

              <h3 style={{
                fontFamily: 'DM Serif Display', fontSize: 18, fontWeight: 600,
                color: item.highlight ? '#E8B44A' : '#1B2B4B',
                marginBottom: 10,
              }}>
                {item.title}
              </h3>
              <p style={{
                fontFamily: 'Source Sans 3', fontSize: 15,
                color: item.highlight ? 'rgba(255,255,255,0.72)' : '#4A5568',
                lineHeight: 1.7,
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
