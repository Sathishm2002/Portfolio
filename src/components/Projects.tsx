"use client";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  BookHeartIcon,
  Leaf,
  ShoppingBag,
  Server,
  Droplets,
  ExternalLink,
  Github,
} from "lucide-react";
import { API_URL } from "@/lib/api";

type Category = "All" | "Full-Stack" | "Frontend" | "Component";

interface ProjectItem {
  _id?: string;
  title: string;
  desc: string;
  tags: string[];
  cat: Exclude<Category, "All">;
  colorBg?: string;
  link?: string;
  githubUrl?: string;
  year?: string;
  featured?: boolean;
  order?: number;
}

const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    title: "StyleCraft – Haircut & Salon Booking System",
    desc: "StyleCraft is a full-stack salon and haircut appointment booking platform built using React, TypeScript, Node.js, Express.js, and MongoDB. It provides three dedicated portals: **Customer Portal:** Browse salon services, explore barber profiles, book appointments, and manage bookings. https://barber-front-end.vercel.app/ **Admin Portal:** Manage barbers, customers, services, appointments, and monitor salon analytics. https://barber-front-end.vercel.app/admin/login **Barber Portal:** Manage appointments, update booking statuses, and control availability. https://barber-front-end.vercel.app/barber/login",
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "Material UI",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "JWT Authentication",
    ],
    cat: "Full-Stack",
    colorBg: "rgba(184,216,240,0.18)",
    link: "https://barber-front-end.vercel.app/",
    githubUrl: "https://github.com/Sathishm2002",
    year: "2026",
  },
  {
    title: "Period Tracker – Menstrual Cycle Tracking Application",
    desc: "The Period Tracker is a user-friendly web application designed to help women track and understand their menstrual cycles. It allows users to record their period start and end dates, monitor cycle length, predict their next period, and estimate their fertile window and ovulation day. The application provides a visual calendar that displays period days, fertile days, ovulation dates, and upcoming periods using different colors for easy identification.",
    tags: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "TypeScript",
      "Redux Toolkit",
      "React 19",
      "REST API",
      "JWT Authentication",
    ],
    cat: "Full-Stack",
    colorBg: "rgba(168,223,209,0.18)",
    link: "https://tracker-bay-three.vercel.app/history",
    githubUrl: "https://github.com/Sathishm2002",
    year: "2026",
  },
  {
    title: "SanSat Space",
    desc: "SanSat Space is a private app for two people to share their love and special moments. Users can chat, save photos, write love notes, listen to music, track moods, and remember their favourite places and memories.",
    tags: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "TypeScript",
      "React 19",
      "REST API",
      "JWT Authentication",
      "Redux Toolkit",
    ],
    cat: "Full-Stack",
    colorBg: "rgba(244,197,197,0.18)",
    link: "https://sansatfrontend.vercel.app/login",
    githubUrl: "https://github.com/Sathishm2002",
    year: "2026",
  },
];

const CATS: Category[] = ["All", "Full-Stack", "Frontend", "Component"];

const PASTEL_BY_CAT: Record<Exclude<Category, "All">, string> = {
  "Full-Stack": "rgba(184,216,240,0.18)",
  Frontend: "rgba(197,184,240,0.18)",
  Component: "rgba(244,197,197,0.18)",
};

function getProjectIcon(p: ProjectItem) {
  const title = p.title.toLowerCase();
  if (title.includes("commerce") || title.includes("shop")) return <ShoppingBag size={22} strokeWidth={1.5} />;
  if (title.includes("yum") || title.includes("food")) return <Leaf size={22} strokeWidth={1.5} />;
  if (title.includes("heart")) return <BookHeartIcon size={22} strokeWidth={1.5} />;
  if (p.cat === "Full-Stack") return <Server size={22} strokeWidth={1.5} />;
  if (p.cat === "Component") return <Droplets size={22} strokeWidth={1.5} />;
  return <LayoutDashboard size={22} strokeWidth={1.5} />;
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  const [filter, setFilter] = useState<Category>("All");
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_PROJECTS);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/projects`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          setProjects(json.data);
        }
      })
      .catch(() => {
        // Keep fallback projects when backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth <= 640);
      setIsTablet(window.innerWidth > 640 && window.innerWidth <= 900);
    };
    check();
    window.addEventListener("resize", check);
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) o.observe(ref.current);
    return () => {
      window.removeEventListener("resize", check);
      o.disconnect();
    };
  }, []);

  const shown =
    filter === "All" ? projects : projects.filter((p) => p.cat === filter);

  // columns: mobile=1, tablet=2, desktop=3
  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(3, 1fr)";

  return (
    <section
      id="projects"
      ref={ref}
      className="r-section"
      style={{ padding: "120px 40px", position: "relative" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            fontWeight: 500,
            color: "var(--rose)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "16px",
            textAlign: "center",
          }}
        >
          Projects
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 400,
            fontSize: "clamp(26px, 3.5vw, 46px)",
            letterSpacing: "-0.02em",
            textAlign: "center",
            color: "var(--text)",
            marginBottom: "36px",
            lineHeight: 1.2,
          }}
        >
          Things I&apos;ve{" "}
          <em style={{ fontStyle: "italic", color: "var(--peach)" }}>
            built & loved
          </em>
        </h2>

        {/* Filter pills */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginBottom: "48px",
            flexWrap: "wrap",
          }}
        >
          {CATS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: isMobile ? "8px 18px" : "9px 22px",
                borderRadius: "100px",
                border: "none",
                background:
                  filter === cat
                    ? "linear-gradient(135deg, var(--blush), var(--lavender))"
                    : "rgba(255,255,255,0.65)",
                backdropFilter: "blur(8px)",
                boxShadow:
                  filter === cat
                    ? "0 4px 16px rgba(197,184,240,0.4)"
                    : "0 2px 8px rgba(180,120,120,0.07)",
                outline:
                  filter === cat ? "none" : "1px solid rgba(232,160,160,0.2)",
                color: filter === cat ? "var(--text)" : "var(--text-mid)",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: isMobile ? "13px" : "14px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: cols, gap: "20px" }}
        >
          {shown.map((p, i) => {
            const cardBg =
              p.colorBg && p.colorBg.startsWith("rgba")
                ? p.colorBg
                : PASTEL_BY_CAT[p.cat] || "rgba(244,197,197,0.18)";
            return (
            <div
              key={p._id || p.title}
              onClick={() => {
                if (p.link && p.link !== "#") {
                  window.open(p.link, "_blank", "noopener,noreferrer");
                }
              }}
              style={{
                cursor: p.link && p.link !== "#" ? "pointer" : "default",
                opacity: vis ? 1 : 0,
                transform: vis ? "none" : "translateY(32px)",
                transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${i * 0.1}s`,
                display: "block",
              }}
            >
              <div
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  height: "100%",
                  background: cardBg,
                  border: "1px solid rgba(255,255,255,0.55)",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 4px 24px rgba(180,120,120,0.07)",
                  transition: "all 0.35s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 14px 40px rgba(180,120,120,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow =
                    "0 4px 24px rgba(180,120,120,0.07)";
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.7)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "18px",
                    boxShadow: "0 4px 12px rgba(180,120,120,0.1)",
                    color: "var(--text-mid)",
                  }}
                >
                  {getProjectIcon(p)}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "10px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "19px",
                      color: "var(--text)",
                      lineHeight: 1.3,
                      paddingRight: "68px",
                    }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 300,
                    fontSize: "13.5px",
                    lineHeight: 1.7,
                    color: "var(--text-mid)",
                    marginBottom: "20px",
                  }}
                >
                  {p.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "4px 11px",
                        borderRadius: "100px",
                        background: "rgba(255,255,255,0.7)",
                        fontFamily: "var(--font-body)",
                        fontSize: "11.5px",
                        color: "var(--text-mid)",
                        fontWeight: 400,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: "24px",
                    right: "24px",
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${p.title} GitHub`}
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.7)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--text-mid)",
                      }}
                    >
                      <Github size={13} strokeWidth={1.5} />
                    </a>
                  )}
                  <a
                    href={p.link || "#"}
                    target={p.link && p.link !== "#" ? "_blank" : "_self"}
                    rel={p.link && p.link !== "#" ? "noopener noreferrer" : undefined}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${p.title} Live Link`}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.7)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-mid)",
                    }}
                  >
                    <ExternalLink size={13} strokeWidth={1.5} />
                  </a>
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
