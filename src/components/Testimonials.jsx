import { useEffect, useRef } from 'react';
import { Star } from '@phosphor-icons/react';

const testimonials = [
  {
    name: 'Sunita Sharma',
    age: 68,
    role: 'Dwarka Resident',
    text: 'After retirement, loneliness was my greatest challenge. The Agewell Centre gave me a caring community, regular health monitoring, and a sense of purpose that I had been missing.',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=120&q=80',
    dark: false,
  },
  {
    name: 'Ramesh Verma',
    age: 72,
    role: 'Janakpuri Resident',
    text: 'The geriatric screening here identified my blood pressure and fall-risk concerns early. The medical team is thorough and genuinely caring. I feel much safer with regular professional monitoring.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
    dark: true,
  },
  {
    name: 'Kamla Devi',
    age: 65,
    role: 'Sector 17, Dwarka',
    text: 'The chair-based exercises and memory sessions have greatly improved my energy and sharpness. Every member is treated with genuine dignity and respect. Truly a home away from home.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
    dark: false,
  },
];

export default function Testimonials() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 140));
      });
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="section" style={{ background: '#FFFFFF' }}>
      <div className="container">

        {/* Heading */}
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="section-label" style={{ display: 'block', textAlign: 'center' }}>Community Voices</span>
          <div className="gold-line" style={{ margin: '0 auto 20px' }} />
          <h2 style={{ fontFamily: 'DM Serif Display', fontSize: 'clamp(26px,3.5vw,42px)', fontWeight: 600, color: '#1B2B4B', marginBottom: 12 }}>
            Words from Our Members
          </h2>
          <p style={{ fontFamily: 'Source Sans 3', fontSize: 17, color: '#4A5568', maxWidth: 500, margin: '0 auto', lineHeight: 1.75 }}>
            Real experiences from senior citizens of Dwarka and Janakpuri.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="fade-up" style={{
              background: t.dark ? '#1B2B4B' : '#FAF7F2',
              border: t.dark ? '1px solid #2C4068' : '1px solid #E2D9CE',
              borderRadius: 18,
              padding: '36px 32px',
              boxShadow: t.dark ? '0 16px 44px rgba(27,43,75,0.25)' : '0 2px 12px rgba(27,43,75,0.07)',
              position: 'relative',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {/* Large quote mark */}
              <div style={{
                fontFamily: 'DM Serif Display', fontSize: 80, lineHeight: 0.8,
                color: t.dark ? 'rgba(200,146,42,0.3)' : 'rgba(200,146,42,0.2)',
                marginBottom: 12, userSelect: 'none',
              }}>
                "
              </div>

              {/* Stars */}
              <div style={{ marginBottom: 16, display: 'flex', gap: 2 }}>
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16} weight="fill" color="#C8922A" />
                ))}
              </div>

              {/* Quote */}
              <p style={{
                fontFamily: 'DM Serif Display', fontStyle: 'italic',
                fontSize: 16, lineHeight: 1.85, marginBottom: 28,
                color: t.dark ? 'rgba(255,255,255,0.85)' : '#374151',
              }}>
                "{t.text}"
              </p>

              {/* Divider */}
              <div style={{ width: 40, height: 2, background: '#C8922A', borderRadius: 1, marginBottom: 20 }} />

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <img src={t.avatar} alt={t.name} style={{
                  width: 52, height: 52, borderRadius: '50%', objectFit: 'cover',
                  border: `2px solid ${t.dark ? '#C8922A' : '#E2D9CE'}`,
                }} />
                <div>
                  <div style={{
                    fontFamily: 'Source Sans 3', fontWeight: 700, fontSize: 16,
                    color: t.dark ? '#FFFFFF' : '#1B2B4B',
                  }}>
                    {t.name}, {t.age}
                  </div>
                  <div style={{
                    fontFamily: 'Source Sans 3', fontSize: 13,
                    color: t.dark ? 'rgba(255,255,255,0.5)' : '#718096',
                    marginTop: 2,
                  }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
