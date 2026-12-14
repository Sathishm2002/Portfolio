'use client';
import { useState, useEffect } from 'react';

const LINKS = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('Home');
  const [open, setOpen]         = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 640);
    check();
    window.addEventListener('resize', check);
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => { window.removeEventListener('resize', check); window.removeEventListener('scroll', fn); };
  }, []);

  const go = (id: string) => {
    setActive(id);
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop pill nav */}
      {!isMobile && (
        <nav style={{
          position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 200,
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '8px 12px',
          borderRadius: '100px',
          background: scrolled ? 'rgba(253,250,245,0.9)' : 'rgba(253,250,245,0.65)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(232,160,160,0.25)',
          boxShadow: scrolled ? '0 8px 32px rgba(180,120,120,0.12)' : 'none',
          transition: 'all 0.4s ease',
          whiteSpace: 'nowrap',
          maxWidth: 'calc(100vw - 24px)',
          overflowX: 'auto',
        }}>
          {LINKS.map(link => (
            <button key={link} onClick={() => go(link)} style={{
              padding: '8px 18px', border: 'none', borderRadius: '100px',
              background: active === link ? 'linear-gradient(135deg, var(--blush), var(--peach))' : 'transparent',
              color: active === link ? 'var(--text)' : 'var(--text-mid)',
              fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '13.5px',
              cursor: 'pointer', transition: 'all 0.3s ease',
              boxShadow: active === link ? '0 2px 12px rgba(232,160,160,0.35)' : 'none',
            }}
            onMouseEnter={e => { if (active !== link) e.currentTarget.style.color = 'var(--text)'; }}
            onMouseLeave={e => { if (active !== link) e.currentTarget.style.color = 'var(--text-mid)'; }}
            >{link}</button>
          ))}
        </nav>
      )}

      {/* Mobile hamburger button */}
      {isMobile && (
        <>
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            style={{
              position: 'fixed', top: '16px', right: '20px', zIndex: 300,
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(253,250,245,0.92)', backdropFilter: 'blur(16px)',
              border: '1px solid rgba(232,160,160,0.3)',
              boxShadow: '0 4px 16px rgba(180,120,120,0.12)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '5px', cursor: 'pointer', transition: 'all 0.3s ease',
            }}
          >
            <span style={{ width: 18, height: 1.5, background: 'var(--text)', borderRadius: 2, transition: 'all 0.3s ease', display: 'block', transform: open ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
            <span style={{ width: 18, height: 1.5, background: 'var(--text)', borderRadius: 2, transition: 'all 0.3s ease', display: 'block', opacity: open ? 0 : 1 }} />
            <span style={{ width: 18, height: 1.5, background: 'var(--text)', borderRadius: 2, transition: 'all 0.3s ease', display: 'block', transform: open ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
          </button>

          {/* Full-screen mobile drawer */}
          <div style={{
            position: 'fixed', inset: 0, zIndex: 250,
            background: 'rgba(253,250,245,0.97)', backdropFilter: 'blur(24px)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: '8px',
            opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
            transition: 'opacity 0.35s ease',
          }}>
            {LINKS.map((link, i) => (
              <button key={link} onClick={() => go(link)} style={{
                padding: '14px 48px', border: 'none', borderRadius: '100px',
                background: active === link ? 'linear-gradient(135deg, var(--blush), var(--lavender))' : 'transparent',
                color: active === link ? 'var(--text)' : 'var(--text-mid)',
                fontFamily: 'var(--font-display)', fontWeight: 400,
                fontSize: '30px', letterSpacing: '-0.01em',
                cursor: 'pointer', transition: 'all 0.3s ease',
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(16px)',
                transitionDelay: `${i * 0.07}s`,
              }}>
                {link}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
