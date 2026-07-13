import { useEffect, useRef } from 'react';
import { HouseSimple, PersonSimpleWalk, Hospital, Leaf } from '@phosphor-icons/react';

const cards = [
  {
    number: '01',
    icon: <HouseSimple size={40} color="#C8922A" weight="fill" />,
    title: 'Families & Caregivers',
    desc: 'Peace of mind for families knowing their elderly loved ones receive professional, compassionate care — including caregiver guidance and stress screening.',
    color: '#C8922A',
  },
  {
    number: '02',
    icon: <PersonSimpleWalk size={40} color="#4A7C59" weight="regular" />,
    title: 'Seniors Seeking Mental Health Support',
    desc: 'For older adults facing depression, anxiety, cognitive changes, or emotional challenges — with in-house Psychiatry and Psychology referrals.',
    color: '#4A7C59',
  },
  {
    number: '03',
    icon: <Hospital size={40} color="#2C4068" weight="fill" />,
    title: 'Older Adults Needing Affordable Healthcare',
    desc: 'Quality geriatric screening, group health programs, and wellness services for all senior citizens — at minimal or no cost.',
    color: '#2C4068',
  },
  {
    number: '04',
    icon: <Leaf size={40} color="#8B4513" weight="fill" />,
    title: 'Individuals Interested in Preventive Wellness',
    desc: 'Chair-based exercises, balance & fall-prevention training, nutrition talks, and health education for active, independent ageing.',
    color: '#8B4513',
  },
];

export default function WhoIsItFor() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 110));
      });
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="section" style={{ background: '#FAF7F2' }}>
      <div className="container">

        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: 56 }}>
          <span className="section-label">Who Is This For?</span>
          <div className="gold-line" />
          <h2 style={{ fontFamily: 'DM Serif Display', fontSize: 'clamp(26px,3.5vw,42px)', fontWeight: 600, color: '#1B2B4B', maxWidth: 540 }}>
            The Agewell Centre Welcomes
          </h2>
          <p style={{ fontFamily: 'Source Sans 3', fontSize: 17, color: '#4A5568', maxWidth: 560, marginTop: 12, lineHeight: 1.75 }}>
            Open to all senior citizens of Dwarka, Janakpuri and nearby localities — regardless of background or condition.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {cards.map((c, i) => (
            <div key={i} className="fade-up" style={{
              background: '#FFFFFF',
              border: '1px solid #E2D9CE',
              borderRadius: 16,
              padding: '36px 28px',
              boxShadow: '0 2px 12px rgba(27,43,75,0.07)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'box-shadow 0.25s ease, transform 0.25s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 36px rgba(27,43,75,0.13)'; e.currentTarget.style.transform = 'translateY(-5px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(27,43,75,0.07)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {/* Large number watermark */}
              <div style={{
                position: 'absolute', top: -10, right: 16,
                fontFamily: 'DM Serif Display', fontSize: 80, fontWeight: 700,
                color: `${c.color}10`, lineHeight: 1, userSelect: 'none',
              }}>
                {c.number}
              </div>

              {/* Icon */}
              <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center' }}>{c.icon}</div>

              {/* Color bar */}
              <div style={{ width: 36, height: 3, background: c.color, borderRadius: 2, marginBottom: 16 }} />

              <h3 style={{
                fontFamily: 'DM Serif Display', fontSize: 19, fontWeight: 600,
                color: '#1B2B4B', marginBottom: 12,
              }}>
                {c.title}
              </h3>
              <p style={{ fontFamily: 'Source Sans 3', fontSize: 15, color: '#4A5568', lineHeight: 1.75 }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
