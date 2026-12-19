'use client';
import { useEffect, useRef, useState } from 'react';
import { Layers, Server, Sprout, Coffee } from 'lucide-react';

function getExactExperience(startYear: number, startMonthIndex: number) {
  const now = new Date();
  const totalMonths = Math.max(
    0,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() - startMonthIndex)
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0) return `${months} mo${months === 1 ? '' : 's'}`;
  if (months === 0) return `${years} yr${years === 1 ? '' : 's'}`;
  return `${years} yr${years === 1 ? '' : 's'} ${months} mo${months === 1 ? '' : 's'}`;
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis]           = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) o.observe(ref.current);
    return () => { window.removeEventListener('resize', check); o.disconnect(); };
  }, []);

 const facts = [
  { icon: <Layers  size={22} strokeWidth={1.5} color="var(--rose)" />,     label: 'End-to-End Craft',  desc: 'From intuitive React UIs to clean RESTful APIs.' },
  { icon: <Server  size={22} strokeWidth={1.5} color="var(--peach)" />,    label: 'Scalable Backends', desc: 'Node.js, Express & MongoDB built for speed and reliability.' },
  { icon: <Sprout  size={22} strokeWidth={1.5} color="var(--mint)" />,     label: 'Lifelong learner',  desc: 'Always exploring the latest in the MERN & web ecosystem.' },
  { icon: <Coffee  size={22} strokeWidth={1.5} color="var(--lavender)" />, label: 'Coffee-powered',    desc: 'Mornings are for lattes and full-stack problem-solving.' },
];

  return (
    <section id="about" ref={ref} className="r-section" style={{ padding: '120px 40px', position: 'relative' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500, color: 'var(--rose)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px', textAlign: 'center' }}>About Me</p>

        {/* Two-column → single column on mobile */}
        <div className="r-2col" style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '40px' : '64px',
          alignItems: 'center', marginBottom: '56px',
        }}>

          {/* Avatar card */}
          <div style={{
            opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(-32px)',
            transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)',
          }}>
            <div style={{ position: 'relative', maxWidth: isMobile ? '300px' : '400px', margin: isMobile ? '0 auto' : '0' }}>
              <div style={{
                width: '100%', paddingBottom: '112%',
                borderRadius: '32px 32px 80px 32px',
                background: 'linear-gradient(145deg, rgba(244,197,197,0.4) 0%, rgba(197,184,240,0.3) 50%, rgba(168,223,209,0.3) 100%)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.6)',
                boxShadow: '0 20px 60px rgba(180,120,120,0.12), inset 0 1px 0 rgba(255,255,255,0.7)',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  {!imgError ? (
                    <img
                      src="/profile.jpg"
                      alt="Sathish M"
                      onError={() => setImgError(true)}
                      style={{
                        width: isMobile ? 100 : 130,
                        height: isMobile ? 100 : 130,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        marginBottom: '20px',
                        boxShadow: '0 8px 30px rgba(197,184,240,0.4)',
                        border: '3px solid rgba(255,255,255,0.8)',
                      }}
                    />
                  ) : (
                    <div
                      aria-label="Sathish M"
                      style={{
                        width: isMobile ? 100 : 130,
                        height: isMobile ? 100 : 130,
                        borderRadius: '50%',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, var(--blush), var(--lavender))',
                        boxShadow: '0 8px 30px rgba(197,184,240,0.4)',
                        border: '3px solid rgba(255,255,255,0.8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-display)',
                        fontSize: isMobile ? '34px' : '42px',
                        fontWeight: 400,
                        color: 'var(--text)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      SM
                    </div>
                  )}
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '18px' : '22px', fontWeight: 400, color: 'var(--text)', marginBottom: '6px' }}>Sathish M</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-soft)' }}>MERN Stack Developer • Chennai</p>
                </div>
                <div style={{ position: 'absolute', top: 20, right: 20, width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--peach), var(--blush))', opacity: 0.6 }} />
                <div style={{ position: 'absolute', bottom: 24, left: 24, width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, var(--mint), var(--sky))', opacity: 0.7 }} />
              </div>

              {/* Floating badge */}
              <div style={{
                position: 'absolute', bottom: isMobile ? '-12px' : '-20px', right: isMobile ? '-8px' : '-20px',
                padding: '12px 18px', borderRadius: '20px',
                background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(232,160,160,0.25)',
                boxShadow: '0 8px 24px rgba(180,120,120,0.12)',
                animation: 'float-med 6s ease-in-out infinite',
              }}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--text-soft)', marginBottom: '2px' }}>Experience</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 400, color: 'var(--text)' }}>
                  {getExactExperience(2025, 2)}
                </p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div style={{
            opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(32px)',
            transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1) 0.15s',
          }}>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 400,
              fontSize: 'clamp(26px, 3.5vw, 46px)', lineHeight: 1.2,
              letterSpacing: '-0.02em', marginBottom: '20px', color: 'var(--text)',
            }}>
              Bridging pixels &amp; APIs into <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>complete</em> experiences
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '16px', lineHeight: 1.8, color: 'var(--text-mid)', marginBottom: '16px' }}>
              I&apos;m a Full-Stack MERN developer with a deep love for building complete, scalable, and performant web applications. I bridge the gap between frontend craft and backend architecture — from responsive React &amp; Next.js interfaces to secure Express APIs and MongoDB databases.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '16px', lineHeight: 1.8, color: 'var(--text-mid)', marginBottom: '0' }}>
              When I&apos;m not writing code, I&apos;m designing database schemas, exploring system architecture, or hunting down the perfect pour-over coffee recipe.
            </p>
          </div>
        </div>

        {/* Fact cards: 4-col → auto-fit on mobile */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(auto-fit, minmax(150px, 1fr))' : 'repeat(4, 1fr)',
          gap: '16px',
        }}>
          {facts.map((f, i) => (
            <div key={f.label} style={{
              padding: '24px 20px', borderRadius: '20px',
              background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.7)',
              boxShadow: '0 4px 20px rgba(180,120,120,0.07)',
              transition: 'all 0.35s ease',
              opacity: vis ? 1 : 0,
              transform: vis ? 'translateY(0)' : 'translateY(28px)',
              transitionDelay: `${0.3 + i * 0.1}s`,
            }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(180,120,120,0.14)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(180,120,120,0.07)'; }}
            >
              <div style={{
  width: 44, height: 44, borderRadius: '12px', marginBottom: '12px',
  background: 'linear-gradient(135deg, rgba(244,197,197,0.3), rgba(197,184,240,0.2))',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}}>
  {f.icon}
</div>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '14px', color: 'var(--text)', marginBottom: '6px' }}>{f.label}</p>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '13px', color: 'var(--text-soft)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
