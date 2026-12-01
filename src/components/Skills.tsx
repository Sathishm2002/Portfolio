'use client';
import { useEffect, useRef, useState } from 'react';

const categories = [
  { name: 'Frontend & UI',        color: 'var(--blush)',    colorRgb: '244,197,197', skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { name: 'Backend & APIs',       color: 'var(--lavender)', colorRgb: '197,184,240', skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Middleware', 'WebSockets'] },
  { name: 'Databases & ODM',      color: 'var(--mint)',     colorRgb: '168,223,209', skills: ['MongoDB', 'Mongoose', 'Aggregation', 'Indexing', 'Firebase'] },
  { name: 'Styling & Design',     color: 'var(--peach)',    colorRgb: '245,200,160', skills: ['CSS Modules', 'Styled Components', 'Sass', 'Bootstrap 5', 'Figma'] },
  { name: 'Tools & Deployment',   color: 'var(--sky)',      colorRgb: '184,216,240', skills: ['Git', 'GitHub', 'Postman', 'Vite', 'Webpack', 'Vercel', 'Render'] },
  { name: 'AI & Productivity',    color: 'var(--blush)',    colorRgb: '244,197,197', skills: ['ChatGPT', 'GitHub Copilot', 'Claude AI', 'Antigravity'] },
];

const expertise = [
  { label: 'React & Next.js',   pct: 92 },
  { label: 'Node.js & Express', pct: 88 },
  { label: 'MongoDB & Mongoose',pct: 86 },
  { label: 'REST API & Auth',   pct: 90 },
  { label: 'UI & CSS Craft',    pct: 94 },
  { label: 'Performance',       pct: 95 },
];

function RadialBar({ label, pct, animate, delay }: { label: string; pct: number; animate: boolean; delay: number }) {
  const r = 44, circ = 2 * Math.PI * r;
  const dash = animate ? circ * (1 - pct / 100) : circ;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', opacity: animate ? 1 : 0, transform: animate ? 'none' : 'scale(0.85)', transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s` }}>
      <div style={{ position: 'relative', width: 90, height: 90 }}>
        <svg width="90" height="90" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(232,160,160,0.12)" strokeWidth="7" />
          <circle cx="50" cy="50" r={r} fill="none" stroke="url(#grad2)" strokeWidth="7" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash} style={{ transition: `stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1) ${delay}s` }} />
          <defs><linearGradient id="grad2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="var(--rose)" /><stop offset="100%" stopColor="var(--lavender)" /></linearGradient></defs>
        </svg>
        <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 400, color: 'var(--text)' }}>{pct}%</span>
      </div>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: '11.5px', color: 'var(--text-mid)', textAlign: 'center', fontWeight: 500 }}>{label}</span>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis]           = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // const [isMobile, setIsMobile]   = useState(false);
const [isTablet, setIsTablet]   = useState(false);

useEffect(() => {
  const check = () => {
    setIsMobile(window.innerWidth <= 768);
    setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1023);
  };
  check();
  window.addEventListener('resize', check);
  return () => window.removeEventListener('resize', check);
}, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) o.observe(ref.current);
    return () => { window.removeEventListener('resize', check); o.disconnect(); };
  }, []);

  const isSmall = typeof window !== 'undefined' && window.innerWidth <= 480;

  return (
    <section id="skills" ref={ref} className="r-section" style={{ padding: '120px 40px', position: 'relative' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500, color: 'var(--rose)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px', textAlign: 'center' }}>Skills</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(26px, 3.5vw, 46px)', letterSpacing: '-0.02em', textAlign: 'center', color: 'var(--text)', marginBottom: '56px', lineHeight: 1.2 }}>
          What I work with <em style={{ fontStyle: 'italic', color: 'var(--lavender)' }}>every day</em>
        </h2>

        {/* Skill pill groups: 2-col → 1-col on mobile */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px', marginBottom: '56px' }}>
          {categories.map((cat, ci) => (
            <div key={cat.name} style={{
              padding: '28px', borderRadius: '24px',
              background: `rgba(${cat.colorRgb}, 0.12)`,
              border: `1px solid rgba(${cat.colorRgb}, 0.3)`,
              backdropFilter: 'blur(8px)',
              opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(24px)',
              transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${ci * 0.12}s`,
            }}>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '12px', color: 'var(--text-mid)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px' }}>{cat.name}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {cat.skills.map(sk => (
                  <span key={sk} style={{ padding: '7px 15px', borderRadius: '100px', background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(4px)', border: `1px solid rgba(${cat.colorRgb}, 0.4)`, fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 400, color: 'var(--text)', cursor: 'none', transition: 'all 0.25s ease', }}
                    onMouseEnter={e => { e.currentTarget.style.background = `rgba(${cat.colorRgb}, 0.3)`; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.75)'; e.currentTarget.style.transform = 'none'; }}
                  >{sk}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Radial expertise: 6 → 3 → 2 cols */}
   <div style={{
  padding: isMobile ? '24px 16px' : '48px', borderRadius: '28px',
  background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.7)',
  boxShadow: '0 8px 40px rgba(180,120,120,0.08)',
  opacity: vis ? 1 : 0, transition: 'opacity 0.7s ease 0.35s',
}}>

  {/* Decorative header */}
  <div style={{ textAlign: 'center', marginBottom: '40px' }}>
    <span style={{
      fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600,
      letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--rose)',
    }}>Proficiency</span>
    <h3 style={{
      fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(20px, 2.5vw, 28px)',
      color: 'var(--text)', marginTop: '8px', letterSpacing: '-0.02em',
    }}>
      Where I <em style={{ fontStyle: 'italic', color: 'var(--lavender)' }}>truly</em> shine
    </h3>
  </div>

  {/* Cards grid */}
  <div style={{
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr 1fr' : isTablet ? 'repeat(3, 1fr)' : 'repeat(6, 1fr)',
    gap: '16px',
  }}>
    {expertise.map((e, i) => {
      const colors = [
        { bg: 'rgba(244,197,197,0.25)', border: 'rgba(244,197,197,0.5)', dot: 'var(--blush)' },
        { bg: 'rgba(197,184,240,0.25)', border: 'rgba(197,184,240,0.5)', dot: 'var(--lavender)' },
        { bg: 'rgba(245,200,160,0.25)', border: 'rgba(245,200,160,0.5)', dot: 'var(--peach)' },
        { bg: 'rgba(168,223,209,0.25)', border: 'rgba(168,223,209,0.5)', dot: 'var(--mint)' },
        { bg: 'rgba(184,216,240,0.25)', border: 'rgba(184,216,240,0.5)', dot: 'var(--sky)' },
        { bg: 'rgba(232,160,160,0.2)',  border: 'rgba(232,160,160,0.4)', dot: 'var(--rose)' },
      ];
      const c = colors[i % colors.length];

      return (
        <div
          key={e.label}
          style={{
            padding: '20px 16px', borderRadius: '20px', textAlign: 'center',
            background: c.bg, border: `1px solid ${c.border}`,
            backdropFilter: 'blur(8px)',
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${0.4 + i * 0.08}s`,
            position: 'relative', overflow: 'hidden',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(180,120,120,0.14)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          {/* Decorative circle bg */}
          <div style={{
            position: 'absolute', top: '-20px', right: '-20px',
            width: 70, height: 70, borderRadius: '50%',
            background: c.dot, opacity: 0.12,
          }} />

          {/* Percentage arc indicator */}
          <div style={{ position: 'relative', display: 'inline-flex', marginBottom: '12px' }}>
            <svg width="70" height="70" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="40" fill="none"
                stroke={c.dot} strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 40}
                strokeDashoffset={vis ? 2 * Math.PI * 40 * (1 - e.pct / 100) : 2 * Math.PI * 40}
                style={{ transition: `stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1) ${0.4 + i * 0.1}s` }}
              />
            </svg>
            <span style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontSize: '16px',
              fontWeight: 400, color: 'var(--text)',
            }}>
              {e.pct}%
            </span>
          </div>

          {/* Label */}
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '11.5px',
            fontWeight: 600, color: 'var(--text)',
            letterSpacing: '0.02em', lineHeight: 1.4,
          }}>
            {e.label}
          </p>

          {/* Thin bottom accent line */}
          <div style={{
            position: 'absolute', bottom: 0, left: '20%', right: '20%',
            height: '2px', borderRadius: '2px',
            background: `linear-gradient(to right, transparent, ${c.dot}, transparent)`,
          }} />
        </div>
      );
    })}
  </div>
</div>
      </div>
    </section>
  );
}
