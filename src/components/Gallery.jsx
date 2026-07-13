import { useEffect, useRef } from 'react';

const images = [
  { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=75', alt: 'Senior yoga class',      tall: true },
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=75', alt: 'Community gathering',    tall: false },
  { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=75', alt: 'Health checkup',         tall: false },
  { src: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=75', alt: 'Counselling session',    tall: true },
  { src: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=75',    alt: 'Seniors socialising',    tall: false },
  { src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=75',    alt: 'Fitness activity',       tall: false },
];

export default function Gallery() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting)
          entry.target.querySelectorAll('.fade-up')
            .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 70));
      });
    }, { threshold: 0.06 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={ref} className="section" style={{ background: '#FAF7F2' }}>
      <div className="container">

        {/* Heading */}
        <div className="fade-up" style={{ marginBottom: 48 }}>
          <span className="section-label">Our Gallery</span>
          <div className="gold-line" />
          <h2 style={{ fontFamily: 'DM Serif Display', fontSize: 'clamp(26px,3.5vw,42px)', fontWeight: 600, color: '#1B2B4B', maxWidth: 480 }}>
            Life at Agewell Centre
          </h2>
          <p style={{ fontFamily: 'Source Sans 3', fontSize: 17, color: '#4A5568', maxWidth: 520, marginTop: 12, lineHeight: 1.75 }}>
            Glimpses of the joy, care, and community that define everyday life at our centre.
          </p>
        </div>

        {/* Masonry grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {images.map((img, i) => (
            <div key={i} className="fade-up" style={{
              borderRadius: 14, overflow: 'hidden',
              border: '1px solid #E2D9CE',
              boxShadow: '0 2px 12px rgba(27,43,75,0.08)',
              gridRow: img.tall ? 'span 2' : 'span 1',
              position: 'relative', cursor: 'pointer',
              transition: 'box-shadow 0.25s ease, transform 0.25s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 36px rgba(27,43,75,0.18)'; e.currentTarget.style.transform = 'scale(1.01)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(27,43,75,0.08)'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <img src={img.src} alt={img.alt} style={{
                width: '100%',
                height: img.tall ? '100%' : 220,
                minHeight: img.tall ? 460 : 220,
                objectFit: 'cover', display: 'block',
                transition: 'transform 0.4s ease',
              }} />
              {/* Hover caption */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg, transparent 50%, rgba(27,43,75,0.65) 100%)',
                opacity: 0, transition: 'opacity 0.3s ease',
                display: 'flex', alignItems: 'flex-end', padding: '18px 16px',
              }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '1'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '0'; }}
              >
                <span style={{ fontFamily: 'Source Sans 3', fontWeight: 600, fontSize: 14, color: '#fff' }}>
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 700px) {
            #gallery .container > div:last-child {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 480px) {
            #gallery .container > div:last-child {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
