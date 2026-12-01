# 🌸 Portfolio — Full-Stack MERN Developer (Soft & Creative)

A dreamy, organic, soft-gradient single-page portfolio for a Full-Stack MERN Developer built with Next.js 14 + TypeScript.

## ✨ Design Highlights

- **Floating organic blobs** — animated gradient shapes softly drifting in the background
- **Custom cursor** — dot + trailing ring with grow effect on hover
- **Floating deco elements** — rings, dots, SVG waves parallax to mouse
- **Typewriter headline** — cycles through animated words with a soft caret
- **Glassmorphism cards** — frosted glass effect with backdrop-filter throughout
- **Radial progress rings** — animated SVG skill indicators
- **Project filter** — pill tabs filter projects by category
- **Scroll-triggered reveals** — all sections fade + slide in on scroll

## 🎨 Design System

| Token          | Value                                  |
|----------------|----------------------------------------|
| `--cream`      | `#fdfaf5` (warm background)            |
| `--blush`      | `#f4c5c5` (soft pink)                  |
| `--lavender`   | `#c5b8f0` (dreamy purple)              |
| `--peach`      | `#f5c8a0` (warm orange)                |
| `--mint`       | `#a8dfd1` (calm green)                 |
| `--sky`        | `#b8d8f0` (light blue)                 |
| Font Display   | **Fraunces** (serif, italic-friendly)  |
| Font Body      | **DM Sans** (300/400/500 weights)      |

## 📁 Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   └── page.tsx            # Assembles all sections
├── components/
│   ├── Cursor.tsx           # Custom dot + ring cursor
│   ├── Blobs.tsx            # Organic animated background blobs
│   ├── Nav.tsx              # Floating pill navigation
│   ├── Hero.tsx             # Typewriter + parallax deco hero
│   ├── About.tsx            # Bio + avatar card + fact tiles
│   ├── Skills.tsx           # Pill tags + radial SVG progress
│   ├── Projects.tsx         # Filterable glass project cards
│   ├── Contact.tsx          # Form + social links
│   └── Footer.tsx           # Minimal footer
└── styles/
    └── globals.css          # CSS vars, keyframes, base styles
```

## 🛠 Quick Start

```bash
# 1. Install
npm install

# 2. Develop
npm run dev
# → open http://localhost:3000

# 3. Build for production
npm run build && npm start
```

## 🔧 Personalise

| What             | Where                             |
|------------------|-----------------------------------|
| Your name        | `Hero.tsx` → `Jamie Chen`         |
| Roles / titles   | `Hero.tsx` → `WORDS` array        |
| Bio text         | `About.tsx` → paragraph content   |
| Skills list      | `Skills.tsx` → `categories` array |
| Projects         | `Projects.tsx` → `PROJECTS` array |
| Email & socials  | `Contact.tsx`                     |
| Color palette    | `globals.css` → `:root` variables |

## 🌐 Deploy to Vercel

```bash
npx vercel
```

Or push to GitHub and import at [vercel.com](https://vercel.com) for auto-deploys.

---

*No extra dependencies beyond Next.js 14 and React 18 — everything is pure CSS + React hooks.*
