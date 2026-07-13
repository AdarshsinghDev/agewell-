import { useState, useEffect } from 'react';
import logo from '../assets/images/download.png';

const links = [
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Programs', href: '#programs' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Contact',  href: '#contact' },
];

export default function Navbar({ onApply }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(250,247,242,0.97)' : 'rgba(250,247,242,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${scrolled ? '#E2D9CE' : 'transparent'}`,
        boxShadow: scrolled ? '0 2px 16px rgba(27,43,75,0.08)' : 'none',
        transition: 'all 0.3s ease',
        padding: '0 32px',
      }}>
        <div style={{
          maxWidth: 1160, margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 72,
        }}>

          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={logo} alt="Rotary Agewell" style={{ height: 44, width: 'auto', objectFit: 'contain' }} />
            <div style={{ borderLeft: '1px solid #C8922A', paddingLeft: 12 }}>
              <div style={{
                fontFamily: 'DM Serif Display', fontWeight: 700, fontSize: 16,
                color: '#1B2B4B', lineHeight: 1.2,
              }}>
                Rotary — Agewell
              </div>
              <div style={{
                fontFamily: 'Source Sans 3', fontSize: 11, fontWeight: 600,
                color: '#C8922A', letterSpacing: '0.12em', textTransform: 'uppercase',
              }}>
                Wellness Centre
              </div>
            </div>
          </a>

          {/* Desktop nav links */}
          <div className="desk-nav" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {links.map(l => (
              <a key={l.label} href={l.href} style={{
                fontFamily: 'Source Sans 3', fontWeight: 500, fontSize: 15,
                color: '#4A5568', padding: '8px 16px', borderRadius: 6,
                transition: 'color 0.2s ease, background 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = '#C8922A'; e.currentTarget.style.background = '#FBF0DC'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#4A5568'; e.currentTarget.style.background = 'transparent'; }}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button onClick={onApply} className="btn-primary" style={{ padding: '10px 24px', fontSize: 14, border: 'none', cursor: 'pointer' }}>
              Apply for Membership
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="hamburger"
              aria-label="Toggle menu"
              style={{
                display: 'none', background: 'none', border: '1px solid #1B2B4B',
                borderRadius: 6, padding: '7px 9px', cursor: 'pointer',
                flexDirection: 'column', gap: 4, alignItems: 'center',
              }}
            >
              {[0,1,2].map(i => (
                <span key={i} style={{ display: 'block', width: 18, height: 2, background: '#1B2B4B', borderRadius: 1 }} />
              ))}
            </button>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .desk-nav { display: none !important; }
            .hamburger { display: flex !important; }
          }
        `}</style>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          position: 'fixed', top: 72, left: 0, right: 0, zIndex: 999,
          background: '#FAF7F2', borderBottom: '1px solid #E2D9CE',
          boxShadow: '0 8px 24px rgba(27,43,75,0.1)',
          padding: '16px 32px 24px',
          display: 'flex', flexDirection: 'column', gap: 2,
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{
              fontFamily: 'Source Sans 3', fontWeight: 500, fontSize: 16,
              color: '#1B2B4B', padding: '12px 16px', borderRadius: 8,
              transition: 'background 0.2s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#FBF0DC'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            >
              {l.label}
            </a>
          ))}
          <button onClick={() => { setOpen(false); onApply(); }} className="btn-primary" style={{ marginTop: 12, justifyContent: 'center', border: 'none', cursor: 'pointer', width: '100%' }}>
            Apply for Membership
          </button>
        </div>
      )}
    </>
  );
}
