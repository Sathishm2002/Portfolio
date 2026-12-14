'use client';
import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { API_URL } from '@/lib/api';

interface ExperienceItem {
  _id?: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  accent?: string;
  accentRgb?: string;
  order?: number;
}

const FALLBACK_EXPERIENCES: ExperienceItem[] = [
  {
    role: 'MERN Stack Developer',
    company: 'Your Current Company Name',
    location: 'Chennai, India',
    period: 'Jan 2025 – Present',
    current: true,
    summary:
      'Building end-to-end full-stack web applications, RESTful APIs, and responsive user interfaces across the MERN ecosystem.',
    highlights: [
      'Developed and maintained scalable React & Next.js frontends with clean, reusable component architecture.',
      'Built secure Node.js & Express.js REST APIs with JWT authentication, middleware, and MongoDB/Mongoose schemas.',
      'Optimized API response times, database queries, and frontend bundle performance for smoother user experiences.',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Next.js', 'TypeScript'],
    accent: 'var(--lavender)',
    accentRgb: '197,184,240',
  },
  {
    role: 'Frontend Developer',
    company: 'NaviGo Tech Solutions',
    location: 'Chennai, India',
    period: '2022 – 2024',
    current: false,
    summary:
      'Contributed to scalable UI component libraries and responsive web interfaces with a focus on accessibility and motion.',
    highlights: [
      'Built reusable UI primitives including forms, cards, navigation, and dashboard widgets.',
      'Collaborated with designers to translate Figma concepts into pixel-perfect, mobile-first interfaces.',
    ],
    stack: ['React', 'JavaScript', 'CSS3', 'Tailwind CSS', 'Framer Motion'],
    accent: 'var(--peach)',
    accentRgb: '245,200,160',
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(FALLBACK_EXPERIENCES);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/experience`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          setExperiences(json.data);
        }
      })
      .catch(() => {
        // Keep fallback experiences when backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) o.observe(ref.current);
    return () => {
      window.removeEventListener('resize', check);
      o.disconnect();
    };
  }, []);

  return (
    <section
      id="experience"
      ref={ref}
      className="r-section"
      style={{ padding: '120px 40px', position: 'relative' }}
    >
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--rose)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '16px',
            textAlign: 'center',
          }}
        >
          Experience
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(26px, 3.5vw, 46px)',
            letterSpacing: '-0.02em',
            textAlign: 'center',
            color: 'var(--text)',
            marginBottom: '56px',
            lineHeight: 1.2,
          }}
        >
          Where I&apos;ve{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>
            built &amp; grown
          </em>
        </h2>

        {/* Timeline */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
            paddingLeft: isMobile ? '0px' : '28px',
          }}
        >
          {/* Vertical timeline line on tablet/desktop */}
          {!isMobile && (
            <div
              style={{
                position: 'absolute',
                left: '7px',
                top: '18px',
                bottom: '18px',
                width: '2px',
                background:
                  'linear-gradient(to bottom, var(--lavender), var(--blush), var(--peach))',
                opacity: 0.45,
                borderRadius: '2px',
              }}
            />
          )}

          {experiences.map((exp, idx) => {
            const accent = exp.accent || (exp.current ? 'var(--lavender)' : 'var(--peach)');
            const accentRgb = exp.accentRgb || (exp.current ? '197,184,240' : '245,200,160');
            return (
            <div
              key={exp._id || `${exp.company}-${exp.role}`}
              style={{
                position: 'relative',
                opacity: vis ? 1 : 0,
                transform: vis ? 'translateY(0)' : 'translateY(28px)',
                transition: `all 0.7s cubic-bezier(0.22,1,0.36,1) ${idx * 0.15}s`,
              }}
            >
              {/* Timeline dot */}
              {!isMobile && (
                <div
                  style={{
                    position: 'absolute',
                    left: '-28px',
                    top: '28px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: exp.current
                      ? 'var(--mint)'
                      : 'rgba(255,255,255,0.95)',
                    border: `3px solid ${accent}`,
                    boxShadow: exp.current
                      ? '0 0 0 6px rgba(168,223,209,0.28)'
                      : '0 2px 10px rgba(180,120,120,0.15)',
                  }}
                />
              )}

              {/* Experience card */}
              <div
                style={{
                  padding: isMobile ? '24px 20px' : '32px',
                  borderRadius: '24px',
                  background: exp.current
                    ? `linear-gradient(135deg, rgba(${accentRgb}, 0.22), rgba(255,255,255,0.72))`
                    : 'rgba(255,255,255,0.62)',
                  backdropFilter: 'blur(14px)',
                  border: exp.current
                    ? `1px solid rgba(${accentRgb}, 0.55)`
                    : '1px solid rgba(255,255,255,0.75)',
                  boxShadow: exp.current
                    ? '0 12px 40px rgba(180,120,120,0.12)'
                    : '0 6px 28px rgba(180,120,120,0.07)',
                  transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow =
                    '0 16px 44px rgba(180,120,120,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = exp.current
                    ? '0 12px 40px rgba(180,120,120,0.12)'
                    : '0 6px 28px rgba(180,120,120,0.07)';
                }}
              >
                {/* Header row */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: '14px',
                        background: 'rgba(255,255,255,0.8)',
                        border: `1px solid rgba(${accentRgb}, 0.4)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-mid)',
                        flexShrink: 0,
                      }}
                    >
                      <Briefcase size={20} strokeWidth={1.5} />
                    </div>
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 400,
                            fontSize: isMobile ? '20px' : '22px',
                            color: 'var(--text)',
                            lineHeight: 1.25,
                          }}
                        >
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '4px 11px',
                              borderRadius: '100px',
                              background: 'rgba(168,223,209,0.35)',
                              border: '1px solid rgba(168,223,209,0.7)',
                              fontFamily: 'var(--font-body)',
                              fontSize: '11px',
                              fontWeight: 600,
                              color: 'var(--text)',
                            }}
                          >
                            <span
                              style={{
                                width: 6,
                                height: 6,
                                borderRadius: '50%',
                                background: '#2d9d78',
                                animation: 'blink-soft 2s ease-in-out infinite',
                              }}
                            />
                            Current
                          </span>
                        )}
                      </div>
                      <p
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '14px',
                          fontWeight: 500,
                          color: 'var(--text-mid)',
                          marginTop: '3px',
                        }}
                      >
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Period & location */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: isMobile ? 'row' : 'column',
                      alignItems: isMobile ? 'center' : 'flex-end',
                      flexWrap: 'wrap',
                      gap: isMobile ? '14px' : '4px',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontFamily: 'var(--font-body)',
                        fontSize: '12.5px',
                        fontWeight: 500,
                        color: 'var(--text-mid)',
                      }}
                    >
                      <Calendar size={13} strokeWidth={1.5} />
                      {exp.period}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontFamily: 'var(--font-body)',
                        fontSize: '12px',
                        color: 'var(--text-soft)',
                      }}
                    >
                      <MapPin size={12} strokeWidth={1.5} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 300,
                    fontSize: '14.5px',
                    lineHeight: 1.75,
                    color: 'var(--text-mid)',
                    marginBottom: '16px',
                  }}
                >
                  {exp.summary}
                </p>

                {/* Highlights */}
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '9px',
                    marginBottom: '20px',
                  }}
                >
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '9px',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        fontSize: '13.5px',
                        lineHeight: 1.6,
                        color: 'var(--text-mid)',
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        strokeWidth={1.75}
                        color="var(--rose)"
                        style={{ marginTop: '3px', flexShrink: 0 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '100px',
                        background: 'rgba(255,255,255,0.78)',
                        border: `1px solid rgba(${accentRgb}, 0.45)`,
                        fontFamily: 'var(--font-body)',
                        fontSize: '12px',
                        fontWeight: 400,
                        color: 'var(--text-mid)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

