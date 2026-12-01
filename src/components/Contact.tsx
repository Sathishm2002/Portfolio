'use client';
import { useEffect, useRef, useState } from 'react';
import { Github, LinkedinIcon, Send, InstagramIcon, CheckCircle ,ArrowRight } from 'lucide-react';
import { API_URL } from '@/lib/api';

function SocialIcon({ name }: { name: string }) {
  const style: React.CSSProperties = {
    width: 36, height: 36, borderRadius: '10px', flexShrink: 0,
    background: 'linear-gradient(135deg, rgba(244,197,197,0.5), rgba(197,184,240,0.4))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--text-mid)',
  };
  if (name === 'GitHub')    return <span style={style}><Github        size={18} strokeWidth={1.5} /></span>;
  if (name === 'LinkedIn')  return <span style={style}><LinkedinIcon  size={18} strokeWidth={1.5} /></span>;
  if (name === 'Telegram')   return <span style={style}><Send   size={18} strokeWidth={1.5} /></span>;
  if (name === 'Instagram') return <span style={style}><InstagramIcon size={18} strokeWidth={1.5} /></span>;
  return null;
}

const socials = [
  { name: 'GitHub',    href: 'https://github.com/Sathishm2002',               sub: 'github.com/Sathishm2002' },
  { name: 'LinkedIn',  href: 'https://linkedin.com/in/sathish-m23',      sub: 'in/sathish-m23' },
  { name: 'Telegram', href: 'https://t.me/sathishmdoodleblue', sub: '@sathishmdoodleblue' },
  { name: 'Instagram', href: 'https://instagram.com/sathish_wolfspirit', sub: 'instagram.com/sathish_wolfspirit' },
];

export default function Contact() {
  const ref                     = useRef<HTMLElement>(null);
  const [vis, setVis]           = useState(false);
  const [sent, setSent]         = useState(false);
  const [sending, setSending]   = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [form, setForm]         = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    const o = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.1 }
    );
    if (ref.current) o.observe(ref.current);
    return () => {
      window.removeEventListener('resize', check);
      o.disconnect();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to send message. Please try again.');
      }

      setSent(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const fieldStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 18px',
    borderRadius: '14px',
    background: 'rgba(255,255,255,0.65)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(232,160,160,0.25)',
    color: 'var(--text)',
    fontFamily: 'var(--font-body)',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="r-section"
      style={{ padding: '120px 40px 80px', position: 'relative' }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500,
            color: 'var(--rose)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px',
          }}>
            Contact
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: 'clamp(26px, 3.5vw, 54px)', letterSpacing: '-0.02em',
            color: 'var(--text)', lineHeight: 1.15, marginBottom: '16px',
          }}>
            Let&apos;s make something<br />
            <em style={{ fontStyle: 'italic', color: 'var(--lavender)' }}>beautiful together</em>
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '16px',
            color: 'var(--text-mid)', lineHeight: 1.75, maxWidth: '460px', margin: '0 auto',
          }}>
            Whether you have a full-stack project in mind, need a backend API, or just want to say hi — my inbox is always open.
          </p>
        </div>

        {/* Grid: 2-col → 1-col on mobile */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1.6fr',
          gap: isMobile ? '32px' : '48px',
          alignItems: 'start',
          opacity: vis ? 1 : 0,
          transform: vis ? 'none' : 'translateY(32px)',
          transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)',
        }}>

          {/* Left: email + socials */}
          <div>
            <div style={{
              padding: '24px 22px', borderRadius: '20px', marginBottom: '16px',
              background: 'linear-gradient(135deg, rgba(244,197,197,0.25), rgba(197,184,240,0.15))',
              border: '1px solid rgba(255,255,255,0.65)', backdropFilter: 'blur(10px)',
            }}>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '10px', color: 'var(--text-soft)',
                letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1px',
              }}>
                Email
              </p>
              <a
                href="mailto:sathishronaldo2345@gmail.com"
                style={{
                  fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 400,
                  color: 'var(--text)', textDecoration: 'none', wordBreak: 'break-all',
                }}
              >
                sathishronaldo2345@gmail.com
              </a>
            </div>

            {/* Socials: 2-col on mobile, 1-col on desktop */}
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : '1fr', gap: '10px' }}>
              {socials.map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '14px 18px', borderRadius: '16px',
                    background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.65)',
                    textDecoration: 'none', cursor: 'pointer', transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.85)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.55)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  <SocialIcon name={s.name} />
                  <div style={{ overflow: 'hidden' }}>
                    <p style={{
                      fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '13px',
                      color: 'var(--text)', marginBottom: '2px',
                    }}>
                      {s.name}
                    </p>
                    {!isMobile && (
                      <p style={{
                        fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--text-soft)',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {s.sub}
                      </p>
                    )}
                  </div>
                 <span style={{ marginLeft: 'auto', flexShrink: 0, color: 'var(--text-soft)' }}>
  <ArrowRight size={16} strokeWidth={1.5} />
</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div style={{
            padding: isMobile ? '28px 20px' : '40px',
            borderRadius: '28px',
            background: 'rgba(255,255,255,0.65)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.75)',
            boxShadow: '0 12px 48px rgba(180,120,120,0.1)',
          }}>
          {sent ? (
  <div style={{ textAlign: 'center', padding: '32px 16px' }}>
    <div style={{
      width: 72, height: 72, borderRadius: '50%', margin: '0 auto 20px',
      background: 'linear-gradient(135deg, rgba(168,223,209,0.4), rgba(197,184,240,0.3))',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 8px 24px rgba(168,223,209,0.4)',
    }}>
      <CheckCircle size={36} strokeWidth={1.5} color="var(--mint)" />
    </div>
    <h3 style={{
      fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 400,
      color: 'var(--text)', marginBottom: '10px',
    }}>
      Message received!
    </h3>
    <p style={{
      fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px',
      color: 'var(--text-mid)', marginBottom: '24px',
    }}>
      Thanks for reaching out! I&apos;ll be in touch within 24 hours.
    </p>
    <button
      onClick={() => setSent(false)}
      style={{
        padding: '11px 28px', borderRadius: '100px',
        background: 'linear-gradient(135deg, var(--blush), var(--lavender))',
        border: 'none', color: 'var(--text)',
        fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '14px',
        cursor: 'pointer', boxShadow: '0 4px 20px rgba(197,184,240,0.4)',
      }}
    >
      Send another 
    </button>
  </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile && window.innerWidth <= 400 ? '1fr' : '1fr 1fr',
                  gap: '12px',
                }}>
                  <div>
                    <label style={{
                      fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 500,
                      color: 'var(--text-mid)', letterSpacing: '0.08em', textTransform: 'uppercase',
                      display: 'block', marginBottom: '8px',
                    }}>
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      style={fieldStyle}
                      onFocus={e => {
                        e.currentTarget.style.borderColor = 'rgba(197,184,240,0.6)';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                        e.currentTarget.style.boxShadow = '0 0 0 4px rgba(197,184,240,0.12)';
                      }}
                      onBlur={e => {
                        e.currentTarget.style.borderColor = 'rgba(232,160,160,0.25)';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.65)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 500,
                      color: 'var(--text-mid)', letterSpacing: '0.08em', textTransform: 'uppercase',
                      display: 'block', marginBottom: '8px',
                    }}>
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      style={fieldStyle}
                      onFocus={e => {
                        e.currentTarget.style.borderColor = 'rgba(197,184,240,0.6)';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                        e.currentTarget.style.boxShadow = '0 0 0 4px rgba(197,184,240,0.12)';
                      }}
                      onBlur={e => {
                        e.currentTarget.style.borderColor = 'rgba(232,160,160,0.25)';
                        e.currentTarget.style.background = 'rgba(255,255,255,0.65)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{
                    fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 500,
                    color: 'var(--text-mid)', letterSpacing: '0.08em', textTransform: 'uppercase',
                    display: 'block', marginBottom: '8px',
                  }}>
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or just say hello..."
                    style={{ ...fieldStyle, resize: 'vertical' }}
                    onFocus={e => {
                      e.currentTarget.style.borderColor = 'rgba(197,184,240,0.6)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                      e.currentTarget.style.boxShadow = '0 0 0 4px rgba(197,184,240,0.12)';
                    }}
                    onBlur={e => {
                      e.currentTarget.style.borderColor = 'rgba(232,160,160,0.25)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.65)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                {error && (
                  <p style={{
                    padding: '10px 14px', borderRadius: '10px',
                    background: 'rgba(232,160,160,0.2)', border: '1px solid rgba(232,160,160,0.45)',
                    color: 'var(--text)', fontFamily: 'var(--font-body)', fontSize: '13px',
                  }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    padding: '15px', borderRadius: '14px', border: 'none',
                    background: 'linear-gradient(135deg, var(--blush) 0%, var(--lavender) 100%)',
                    color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 600,
                    fontSize: '15px', cursor: sending ? 'not-allowed' : 'pointer',
                    opacity: sending ? 0.7 : 1,
                    transition: 'all 0.35s ease',
                    boxShadow: '0 4px 24px rgba(197,184,240,0.4)',
                  }}
                  onMouseEnter={e => {
                    if (sending) return;
                    e.currentTarget.style.boxShadow = '0 8px 36px rgba(197,184,240,0.6)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = '0 4px 24px rgba(197,184,240,0.4)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}