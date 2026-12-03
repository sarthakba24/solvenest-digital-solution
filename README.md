# SolveNest — Website

A cinematic, streaming-inspired website for **SolveNest**, a technology studio. Services are "Originals", the process is told as seasons, and the team is the cast.

## Run locally (Node.js 18+)

```bash
npm install
npm run dev      # development
npm run build    # production build -> dist/
```

Deploy `dist/` to Vercel, Netlify, GitHub Pages or any static host.

## Editing content

Almost everything lives in **`src/data/portfolio.ts`**:

| To change | Edit |
| --- | --- |
| Email, WhatsApp number, Instagram | `CONTACT` |
| Name, intro, tagline | `profile` |
| Services (cards and pop-ups) | `serviceDefs` |
| Team | `achievements` |
| Process steps | `seasons` |
| "Why SolveNest" row | `topPicks` |
| Tech / skills | `skillCategories` |
| Intro reel | `introSlides` |

Logo mark: replace `public/assets/portrait-420.webp`, `portrait-720.webp`, `portrait-1100.webp` (transparent WebP) and `og-image.jpg` (social preview).

Stack: React 18, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lenis.
