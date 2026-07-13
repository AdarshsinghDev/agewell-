import { FacebookLogo, YoutubeLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react';

const gdfLinks = {
  'GDF': [
    { label: 'About Us',          href: '#about' },
    { label: 'Services',          href: '#services' },
    { label: 'Happiness Academy', href: '#' },
    { label: 'Agewell Centre',    href: '#' },
    { label: 'Contact Us',        href: '#contact' },
  ],
  'Services': [
    { label: 'Health',                     href: '#' },
    { label: 'Child Development',          href: '#' },
    { label: 'Education & Skill Training', href: '#' },
    { label: 'Women Empowerment',          href: '#' },
    { label: 'Disability Empowerment',     href: '#' },
    { label: 'Technology & Innovation',    href: '#' },
    { label: 'Public Policy',              href: '#' },
  ],
  'Organization': [
    { label: 'Our Team',    href: '#' },
    { label: 'Partnerships', href: '#' },
    { label: 'Careers',     href: '#' },
    { label: 'Blog',        href: '#' },
    { label: 'Reports',     href: '#' },
    { label: 'FAQs',        href: '#' },
  ],
  'Legal': [
    { label: 'Privacy Policy',    href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Refund Policy',     href: '#' },
  ],
};

const addresses = [
  { city: 'Janakpuri, Delhi',  addr: 'C-2/229, Janakpuri' },
  { city: 'Dehradun',          addr: '4/18, Ashirwad Enclave, Dehradun' },
  { city: 'Thano (Upcoming)',  addr: 'Village Sungaon, Thano, Dehradun — Old Age Care Wellbeing' },
  { city: 'Dwarka (Agewell)',  addr: 'Plot no-155 C-8, Pocket C, Sector 17, Dwarka, New Delhi — 110078' },
];

const socials = [
  { label: 'Facebook',  icon: <FacebookLogo size={18} />, href: '#' },
  { label: 'YouTube',   icon: <YoutubeLogo size={18} />, href: '#' },
  { label: 'Instagram', icon: <InstagramLogo size={18} />, href: '#' },
  { label: 'LinkedIn',  icon: <LinkedinLogo size={18} />, href: '#' },
];

export default function Footer() {
  return (
    <footer id="contact" style={{ background: '#111827', color: 'rgba(255,255,255,0.6)', paddingTop: 72, position: 'relative', overflow: 'hidden' }}>

      {/* Subtle gold top border */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent, #C8922A 30%, #C8922A 70%, transparent)' }} />

      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 2 }}>

        {/* ── Main grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '280px repeat(4, 1fr)',
          gap: 40,
          paddingBottom: 56,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>

          {/* Brand column */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{
                fontFamily: 'DM Serif Display', fontWeight: 700, fontSize: 20,
                color: '#FFFFFF', lineHeight: 1.2, marginBottom: 4,
              }}>
                Rotary — Agewell
              </div>
              <div style={{
                fontFamily: 'Source Sans 3', fontSize: 12, fontWeight: 600,
                color: '#C8922A', letterSpacing: '0.14em', textTransform: 'uppercase',
              }}>
                Wellness Centre
              </div>
            </div>

            <p style={{
              fontFamily: 'Source Sans 3', fontSize: 14,
              color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginBottom: 24, maxWidth: 240,
            }}>
              A Senior Citizen Wellness Centre by Global Development Foundation &
              Rotary Club of Delhi Janak, Dwarka Sector-17.
            </p>

            {/* Contact quick info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {[
                { label: 'Address', val: 'Sector 17, Dwarka, New Delhi' },
                { label: 'Event',   val: '9th May 2026' },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ fontFamily: 'Source Sans 3', fontSize: 11, fontWeight: 700, color: '#C8922A', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: 'Source Sans 3', fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>
                    {item.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 8 }}>
              {socials.map(s => (
                <a key={s.label} href={s.href} title={s.label} style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Source Sans 3', fontSize: 12, fontWeight: 700,
                  color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
                  transition: 'background 0.2s ease, color 0.2s ease, border-color 0.2s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(200,146,42,0.2)'; e.currentTarget.style.color = '#C8922A'; e.currentTarget.style.borderColor = 'rgba(200,146,42,0.3)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(gdfLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{
                fontFamily: 'Source Sans 3', fontSize: 13, fontWeight: 700,
                color: '#FFFFFF', marginBottom: 18,
                letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                {heading}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(link => (
                  <li key={link.label}>
                    <a href={link.href} style={{
                      fontFamily: 'Source Sans 3', fontSize: 14,
                      color: 'rgba(255,255,255,0.48)', transition: 'color 0.2s ease',
                    }}
                      onMouseEnter={e => { e.target.style.color = '#C8922A'; }}
                      onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.48)'; }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Addresses ── */}
        <div style={{ padding: '32px 0 36px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <h4 style={{
            fontFamily: 'Source Sans 3', fontSize: 12, fontWeight: 700,
            color: '#C8922A', letterSpacing: '0.14em', textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            Our Addresses
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {addresses.map((a, i) => (
              <div key={i} style={{
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 10,
                transition: 'border-color 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(200,146,42,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
              >
                <div style={{ fontFamily: 'Source Sans 3', fontSize: 11, fontWeight: 700, color: '#C8922A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 5 }}>
                  {a.city}
                </div>
                <div style={{ fontFamily: 'Source Sans 3', fontSize: 13, color: 'rgba(255,255,255,0.48)', lineHeight: 1.6 }}>
                  {a.addr}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{
          padding: '22px 0',
          display: 'flex', flexWrap: 'wrap', gap: 16,
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ fontFamily: 'Source Sans 3', fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Global Development Foundation & Rotary Club of Delhi Janak. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms & Conditions', 'Refund Policy'].map(item => (
              <a key={item} href="#" style={{
                fontFamily: 'Source Sans 3', fontSize: 12,
                color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s ease',
              }}
                onMouseEnter={e => { e.target.style.color = '#C8922A'; }}
                onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.3)'; }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Responsive footer columns */}
        <style>{`
          @media (max-width: 1024px) {
            footer > div > div:first-of-type {
              grid-template-columns: 1fr 1fr 1fr !important;
            }
          }
          @media (max-width: 640px) {
            footer > div > div:first-of-type {
              grid-template-columns: 1fr 1fr !important;
            }
          }
        `}</style>
      </div>
    </footer>
  );
}
