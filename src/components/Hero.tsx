'use client';
import { useEffect, useRef, useState } from 'react';
import { Bookmark } from 'lucide-react';

const WORDS = ['Web Apps', 'REST APIs', 'Backends', 'Experiences'];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [chars, setChars]     = useState('');
  const [erasing, setErasing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const deco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* typewriter */
  useEffect(() => {
    const word = WORDS[wordIdx];
    let t: NodeJS.Timeout;
    if (!erasing && chars.length < word.length) {
      t = setTimeout(() => setChars(word.slice(0, chars.length + 1)), 70);
    } else if (!erasing && chars.length === word.length) {
      t = setTimeout(() => setErasing(true), 2200);
    } else if (erasing && chars.length > 0) {
      t = setTimeout(() => setChars(chars.slice(0, -1)), 38);
    } else {
      setErasing(false);
      setWordIdx(i => (i + 1) % WORDS.length);
    }
    return () => clearTimeout(t);
  }, [chars, erasing, wordIdx]);

  /* parallax — desktop only */
  useEffect(() => {
    if (isMobile) return;
    const fn = (e: MouseEvent) => {
      if (!deco.current) return;
      const dx = (e.clientX / window.innerWidth  - 0.5) * 24;
      const dy = (e.clientY / window.innerHeight - 0.5) * 16;
      deco.current.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    window.addEventListener('mousemove', fn);
    return () => window.removeEventListener('mousemove', fn);
  }, [isMobile]);

  return (
    <section id="home" className="r-hero" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '120px 40px 80px', position: 'relative',
      textAlign: 'center', overflow: 'hidden',
    }}>

      {/* Decorative floating shapes — hidden on small mobile */}
      <div ref={deco} style={{ position: 'absolute', inset: 0, transition: 'transform 0.6s ease', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '12%', left: isMobile ? '-5%' : '8%', width: isMobile ? 100 : 180, height: isMobile ? 100 : 180, border: '1.5px solid rgba(197,184,240,0.45)', borderRadius: '50%', animation: 'float-slow 14s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', top: '22%', left: isMobile ? '5%' : '14%', width: 28, height: 28, background: 'radial-gradient(circle, var(--peach), var(--blush))', borderRadius: '50%', opacity: 0.8, animation: 'float-med 9s ease-in-out infinite' }} />
        {!isMobile && <>
          <div style={{ position: 'absolute', top: '30%', right: '6%', width: 240, height: 240, border: '1px solid rgba(168,223,209,0.4)', borderRadius: '50%', animation: 'float-slow 18s ease-in-out infinite reverse' }} />
          <div style={{ position: 'absolute', bottom: '22%', right: '14%', width: 20, height: 20, background: 'radial-gradient(circle, var(--lavender), var(--sky))', borderRadius: '50%', opacity: 0.9, animation: 'float-med 11s ease-in-out infinite 2s' }} />
          <svg style={{ position: 'absolute', bottom: '18%', left: '5%', opacity: 0.25 }} width="120" height="60" viewBox="0 0 120 60" fill="none"><path d="M0 30 Q30 0 60 30 Q90 60 120 30" stroke="var(--rose)" strokeWidth="1.5" strokeLinecap="round" /></svg>
          <svg style={{ position: 'absolute', top: '60%', left: '4%', opacity: 0.2, animation: 'spin-gentle 30s linear infinite' }} width="100" height="100" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="46" stroke="var(--peach)" strokeWidth="1" strokeDasharray="6 6" /></svg>
        </>}
      </div>

      {/* Badge */}
      <div className="anim-up d1" style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        padding: '7px 18px', borderRadius: '100px',
        background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)',
        border: '1px solid rgba(232,160,160,0.3)',
        boxShadow: '0 4px 16px rgba(180,120,120,0.08)',
        marginBottom: '32px',
        fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-mid)',
      }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--mint)', display: 'inline-block', animation: 'blink-soft 2.4s ease-in-out infinite' }} />
        Open to new opportunities
      </div>

      {/* Headline */}
      <h1 className="anim-up d2" style={{
        fontFamily: 'var(--font-display)', fontWeight: 400,
        fontSize: 'clamp(32px, 8.5vw, 96px)', lineHeight: 1.12,
        letterSpacing: '-0.025em', color: 'var(--text)',
        marginBottom: '16px', maxWidth: '820px', width: '100%',
        wordBreak: 'break-word',
      }}>
        I craft scalable
        <br />
        <em style={{ fontStyle: 'italic', fontWeight: 300 }}>MERN </em>
        <span style={{
          display: 'inline-block',
          minWidth: isMobile ? '0px' : '280px',
          textAlign: isMobile ? 'center' : 'left',
          background: 'linear-gradient(135deg, var(--rose) 0%, var(--lavender) 60%, var(--mint) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          {chars}
          <span style={{ animation: 'blink-soft 0.9s step-end infinite', borderRight: '3px solid var(--rose)', marginLeft: '2px' }} />
        </span>
      </h1>

      {/* Sub */}
      <p className="anim-up d3" style={{
        fontFamily: 'var(--font-body)', fontWeight: 300,
        fontSize: 'clamp(15px, 2vw, 19px)', color: 'var(--text-mid)',
        maxWidth: '560px', lineHeight: 1.75, marginBottom: '48px',
        padding: '0 8px',
      }}>
        Hi, I&apos;m <strong style={{ fontWeight: 500, color: 'var(--text)' }}>Sathish M</strong> — a Full-Stack MERN Developer building end-to-end web applications, from pixel-perfect React UIs to scalable Node.js &amp; MongoDB backends.
      </p>

      {/* CTAs */}
      <div className="anim-up d4" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '72px' }}>
        <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: isMobile ? '13px 28px' : '15px 38px', borderRadius: '100px',
          background: 'linear-gradient(135deg, var(--blush) 0%, var(--lavender) 100%)',
          color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: isMobile ? '14px' : '15px',
          textDecoration: 'none', cursor: 'pointer', transition: 'all 0.35s ease',
          boxShadow: '0 4px 24px rgba(197,184,240,0.45)',
        }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 36px rgba(197,184,240,0.65)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(197,184,240,0.45)'; e.currentTarget.style.transform = 'translateY(0)'; }}
 >
  See my work
  <Bookmark size={16} strokeWidth={1.5} />
</a>

        <a href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} style={{
          padding: isMobile ? '13px 28px' : '15px 38px', borderRadius: '100px',
          background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(232,160,160,0.3)',
          color: 'var(--text-mid)', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: isMobile ? '14px' : '15px',
          textDecoration: 'none', cursor: 'pointer', transition: 'all 0.35s ease',
        }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.7)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >Say hello</a>
      </div>

      {/* Scroll nudge */}
      <div className="anim-up d5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', opacity: 0.5 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-soft)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>scroll</span>
        <div style={{ width: '22px', height: '36px', border: '1.5px solid rgba(180,120,120,0.35)', borderRadius: '12px', display: 'flex', justifyContent: 'center', paddingTop: '6px' }}>
          <div style={{ width: '3px', height: '8px', borderRadius: '2px', background: 'var(--rose)', animation: 'float-med 1.8s ease-in-out infinite' }} />
        </div>
      </div>
    </section>
  );
}
