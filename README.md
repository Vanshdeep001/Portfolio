# Vansh Deep Srivastava — Portfolio v2

A single-page, template-style portfolio: black canvas, white Space Mono type,
full-viewport video backgrounds, and a mouse-parallax photo hero.

**Stack:** React + TypeScript + Vite + Tailwind CSS + Framer Motion.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build to /dist
npm run preview
```

## Structure

- `src/App.tsx` — page shell + 800ms entrance timer
- `src/data.ts` — all content (metrics, projects, experience, socials, video URLs)
- `src/components/` — `ScrambleIn`, `ScrambleText`, `Logo`, `SquashHamburger`, `Navbar`
- `src/sections/` — `Hero`, `Manifesto`, `Metrics`, `Work`, `Skills`, `Experience`, `Footer`

## Sections

1. **Hero** — mouse-parallax photo (`public/profile.jpeg`), name + role, `SRIVASTAVA` watermark
2. **Manifesto** — scroll-driven 3D text over video
3. **Metrics** — 200+ DSA · 9.3 CGPA · 3 products
4. **Work** — Causify, AlgoBench, CoreConceptsStudio (live + code links)
5. **Skills** — Web / DevOps & Cloud / AI-ML / DSA
6. **Experience** — Samyukt, IET, Hypervision, RSVI
7. **Footer / Contact** — video, socials, email

Edit `src/data.ts` to update any content.
