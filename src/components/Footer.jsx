import { FacebookLogo, YoutubeLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react';

const quickLinks = [
  { label: 'About Us',    href: '#about' },
  { label: 'Services',    href: '#services' },
  { label: 'Programs',    href: '#programs' },
  { label: 'Gallery',     href: '#gallery' },
];

const serviceLinks = [
  { label: 'Health',                     href: '#' },
  { label: 'Education & Skill Training', href: '#' },
  { label: 'Women Empowerment',          href: '#' },
  { label: 'Disability Empowerment',     href: '#' },
  { label: 'Technology & Innovation',    href: '#' },
];

const orgLinks = [
  { label: 'About GDF',    href: '#' },
  { label: 'Our Team',     href: '#' },
  { label: 'Partnerships', href: '#' },
  { label: 'Careers',      href: '#' },
  { label: 'Blog',         href: '#' },
  { label: 'FAQs',         href: '#' },
];

const addresses = [
  { city: 'Janakpuri, Delhi',  addr: 'C-2/229, Janakpuri' },
  { city: 'Dehradun',          addr: '4/18, Ashirwad Enclave, Dehradun' },
  { city: 'Thano (Upcoming)',  addr: 'Village Sungaon, Thano, Dehradun' },
  { city: 'Dwarka — Agewell',  addr: 'Plot no-155 C-8, Pocket C, Sector 17, New Delhi 110078' },
];

const socials = [
  { label: 'Facebook',  Icon: FacebookLogo,  href: '#' },
  { label: 'YouTube',   Icon: YoutubeLogo,   href: '#' },
  { label: 'Instagram', Icon: InstagramLogo, href: '#' },
  { label: 'LinkedIn',  Icon: LinkedinLogo,  href: '#' },
];

function LinkColumn({ heading, links }) {
  return (
    <div>
      <h4 style={{
        fontFamily: 'Source Sans 3', fontSize: 12, fontWeight: 700,
        color: '#FFFFFF', marginBottom: 16,
        letterSpacing: '0.12em', textTransform: 'uppercase',
      }}>
        {heading}
      </h4>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {links.map(link => (
          <li key={link.label}>
            <a
              href={link.href}
              style={{
                fontFamily: 'Source Sans 3', fontSize: 14,
                color: 'rgba(255,255,255,0.50)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => { e.target.style.color = '#C8922A'; }}
              onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.50)'; }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" style={{
      background: '#111827',
      paddingTop: 64,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Gold top line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: 'linear-gradient(90deg, transparent, #C8922A 30%, #C8922A 70%, transparent)',
      }} />

      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>

        {/* ── TOP: Brand + 3 link columns ── */}
        <div className="footer-top-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr 1fr 1fr',
          gap: 40,
          paddingBottom: 48,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>

          {/* Brand */}
          <div>
            <div style={{ marginBottom: 14 }}>
              <div style={{
                fontFamily: 'DM Serif Display', fontSize: 20,
                color: '#FFFFFF', lineHeight: 1.2, marginBottom: 4,
              }}>
                Rotary — Agewell
              </div>
              <div style={{
                fontFamily: 'Source Sans 3', fontSize: 11, fontWeight: 600,
                color: '#C8922A', letterSpacing: '0.14em', textTransform: 'uppercase',
              }}>
                Wellness Centre
              </div>
            </div>

            <p style={{
              fontFamily: 'Source Sans 3', fontSize: 14,
              color: 'rgba(255,255,255,0.48)', lineHeight: 1.75,
              marginBottom: 20, maxWidth: 220,
            }}>
              A Senior Citizen Wellness Centre by GDF & Rotary Club of Delhi Janak, Dwarka Sector-17.
            </p>

            {/* Key info */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: 'Source Sans 3', fontSize: 11, fontWeight: 700, color: '#C8922A', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 3 }}>
                Event Date
              </div>
              <div style={{ fontFamily: 'Source Sans 3', fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>
                9th May 2026
              </div>
            </div>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 8 }}>
              {socials.map(({ label, Icon, href }) => (
                <a key={label} href={href} title={label} style={{
                  width: 34, height: 34, borderRadius: 7,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.55)',
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(200,146,42,0.2)';
                    e.currentTarget.style.color = '#C8922A';
                    e.currentTarget.style.borderColor = 'rgba(200,146,42,0.3)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <LinkColumn heading="Quick Links" links={quickLinks} />
          <LinkColumn heading="Services"    links={serviceLinks} />
          <LinkColumn heading="Organization" links={orgLinks} />
        </div>

        {/* ── ADDRESSES ── */}
        <div style={{ padding: '32px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <h4 style={{
            fontFamily: 'Source Sans 3', fontSize: 11, fontWeight: 700,
            color: '#C8922A', letterSpacing: '0.16em', textTransform: 'uppercase',
            marginBottom: 18,
          }}>
            Our Addresses
          </h4>
          <div className="footer-addr-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 14,
          }}>
            {addresses.map((a, i) => (
              <div key={i} style={{
                padding: '12px 14px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 8,
                transition: 'border-color 0.2s ease',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(200,146,42,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
              >
                <div style={{
                  fontFamily: 'Source Sans 3', fontSize: 10, fontWeight: 700,
                  color: '#C8922A', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 5,
                }}>
                  {a.city}
                </div>
                <div style={{
                  fontFamily: 'Source Sans 3', fontSize: 13,
                  color: 'rgba(255,255,255,0.45)', lineHeight: 1.6,
                }}>
                  {a.addr}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="footer-bottom" style={{
          padding: '20px 0',
          display: 'flex', flexWrap: 'wrap', gap: 12,
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{
            fontFamily: 'Source Sans 3', fontSize: 12,
            color: 'rgba(255,255,255,0.28)',
          }}>
            © {new Date().getFullYear()} Global Development Foundation & Rotary Club of Delhi Janak.
          </div>
          <div className="footer-legal" style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {['Privacy Policy', 'Terms & Conditions', 'Refund Policy'].map(item => (
              <a key={item} href="#" style={{
                fontFamily: 'Source Sans 3', fontSize: 12,
                color: 'rgba(255,255,255,0.28)',
                transition: 'color 0.2s ease',
              }}
                onMouseEnter={e => { e.target.style.color = '#C8922A'; }}
                onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.28)'; }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── RESPONSIVE ── */}
      <style>{`
        /* Tablet */
        @media (max-width: 900px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
          .footer-addr-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        /* Mobile */
        @media (max-width: 560px) {
          footer { padding-top: 48px !important; }
          footer > div { padding: 0 16px !important; }
          .footer-top-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            padding-bottom: 32px !important;
          }
          .footer-addr-grid {
            grid-template-columns: 1fr !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 10px !important;
          }
          .footer-legal {
            gap: 14px !important;
          }
        }
      `}</style>
    </footer>
  );
}
