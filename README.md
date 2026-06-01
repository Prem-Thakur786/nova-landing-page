# NovaUI — Responsive Landing Page

A modern, fully responsive landing page built with **React**, **Vite**, and **Tailwind CSS v4**. Features a dark design system with glassmorphism cards, gradient text, animated sections, and smooth scroll navigation.

---

## Preview

| Section | Description |
|---|---|
| **Hero** | Full-viewport with grid background, glow blobs, gradient headline, animated stat cards |
| **Services** | 6-card grid with colored icon boxes and hover effects |
| **Pricing** | 3-tier plans with checkmark lists and a featured "Most Popular" card |
| **Testimonials** | 6 customer quotes with star ratings and gradient avatars |
| **CTA** | Full-width gradient banner with dual action buttons |

---

## Tech Stack

- [React 19](https://react.dev) — UI library
- [Vite 8](https://vite.dev) — build tool with HMR
- [Tailwind CSS v4](https://tailwindcss.com) — utility-first styling
- [React Router v7](https://reactrouter.com) — client-side routing

---

## Getting Started

### Prerequisites

- Node.js `18+`
- npm or yarn

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/responsiveLandingPage.git
cd responsiveLandingPage

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Hero section with stat cards
│   ├── Services.jsx      # Services grid (6 cards)
│   ├── Pricing.jsx       # Pricing plans (3 tiers)
│   ├── Testimonials.jsx  # Customer testimonials
│   └── CTA.jsx           # Call-to-action banner
├── App.jsx               # Root layout, navbar, footer
├── main.jsx              # React entry point
└── index.css             # Global styles, animations, utilities
public/
└── favicon.svg           # Branded SVG favicon
```

---

## Features

- **Responsive** — mobile-first layout, works on all screen sizes
- **Smooth scroll** — all nav links and buttons scroll to their target section
- **Glassmorphism** — frosted glass cards with `backdrop-filter`
- **Gradient text** — violet → indigo → cyan headline gradients
- **Glow blobs** — ambient radial gradient background effects
- **Animations** — `fade-up`, `float`, `pulse-slow` keyframe animations
- **Grid background** — subtle dot/line grid on the hero section
- **Hover effects** — card lift, border color change, opacity reveals

---

## Customisation

### Colors
Edit the gradient stops in `index.css` under `.gradient-text` and `.glow-violet / .glow-cyan`.

### Content
All copy and data live at the top of each component file as plain JS arrays — no CMS needed:

```js
// Services.jsx
const services = [ { icon, title, description, color, border }, ... ]

// Pricing.jsx
const plans = [ { name, price, features, featured, cta }, ... ]

// Testimonials.jsx
const testimonials = [ { name, role, initials, color, text, stars }, ... ]
```

### Animations
Custom animations are defined in `index.css` under `@theme` and `@keyframes`. Adjust duration and easing there.

---

## License

MIT — free to use for personal and commercial projects.
