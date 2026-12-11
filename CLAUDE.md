# CLAUDE.md — Portfolio Design System, Architecture & Roadmap

This file is the source of truth for the visual style, positioning, codebase conventions, and future iterations of Lochana Bandara's portfolio (`lochanabandara.com`).

---

## 1. Identity & Positioning

- **Owner:** Lochana Bandara
- **Current Status:** Final-Year Computer Engineering Undergraduate, University of Sri Jayewardenepura (2022–2026)
- **Target Roles:** Forward Deployed Engineer (FDE), Data Engineer, AI Engineer
- **Tone:** Calm, technical, concrete, understated. No hype words, no arbitrary skill percentages, no profile photo.

---

## 2. Visual & Design System (Swiss Paper Editorial)

### Color Palette (`tailwind.config.ts` & `src/app/globals.css`)
- **Paper (Base Canvas):** `#F2EFE9` (`bg-paper`)
- **Paper Elevated (Cards / Inputs):** `#FAF8F4` (`bg-paper-elevated`)
- **Paper Recessed (Image placeholders / subtle contrast):** `#E8E4DA` (`bg-paper-recessed`)
- **Hairline Border:** `#DCD7CC` (`border-paper-border`)
- **Ink (Primary Text & Primary Buttons):** `#141413` (`text-ink`)
- **Ink Muted (Body Copy):** `#57534E` (`text-ink-muted`)
- **Ink Subtle (Dates / Captions):** `#78716C` (`text-ink-subtle`)
- **Editorial Accent (Links, Status, Category Codes):** `#1E3A8A` (`text-accent`), soft badge `#EFF4FF` (`bg-accent-soft`)

### Typography (`src/app/layout.tsx`)
- **Display / Headings (`font-serif`):** `Newsreader` (weights 400, 500, 600; normal & italic)
- **Body / UI (`font-sans`):** `Plus Jakarta Sans` (weights 400, 500, 600, 700)
- **Metadata / Tech Tags / Flow Labels (`font-mono`):** `JetBrains Mono` (weights 400, 500)

### Layout & Surface Rules
- Single-column container `max-w-5xl mx-auto px-5 sm:px-8`.
- Sections separated by `1px` hairline dividers (`.hairline-divider`) rather than heavy background color blocks.
- Cards use `.gallery-plate` (`#FAF8F4` + `1px solid #DCD7CC`, crisp `rounded-sm` gallery-print corners) and `.gallery-plate-hover` (ink border sweep on hover).
- Global `.washi-grain` texture + `SumiBrushDivider.tsx` (animated SVG brush-stroke dividers between sections) + desktop vertical editorial marginalia (`.vertical-marginalia`, `writing-mode: vertical-rl`, English-only index labels `01`–`04`).
- Continuous sumi-e ink artwork across the scroll (`public/sakura-branch.jpg` with gentle wind sway in Hero, `public/sumi-mist.jpg` in About, `public/sakura-footer.jpg` anchored cleanly across Contact/Footer, all blended via `mix-blend-multiply`), paired with full-viewport `SakuraCanvas.tsx` drifting petals and click-triggered petal bursts.
- Avoid dark gradients, neon glows, glassmorphism blurs over dark backgrounds, or stock profile photos.

---

## 3. SEO Implementation

- **Metadata (`src/app/layout.tsx`):** `metadataBase: https://lochanabandara.com`, canonical `/`, OpenGraph, Twitter Card, and `robots` directives targeting `Forward Deployed Engineer`, `Data Engineer`, and `AI Engineer`.
- **Structured Data:** `Person` and `WebSite` JSON-LD injected in `src/app/layout.tsx`.
- **Crawl Files:** `src/app/sitemap.ts` and `src/app/robots.ts` configured with `export const dynamic = 'force-static'` so `next build` emits static `sitemap.xml` and `robots.txt` into `out/`.

---

## 4. Technical Stack & Commands

- **Stack:** Next.js 14 (`output: 'export'`), TypeScript, Tailwind CSS, Framer Motion, React Icons.
- **Commands:**
  - `npm run dev` — Local development server (`http://localhost:3000`)
  - `npm run lint` — ESLint check
  - `npm run build` — Static export to `out/`
- **Contact Form:** Configured in `src/components/Contact.tsx`. Uses `NEXT_PUBLIC_WEB3FORMS_KEY` when set; otherwise submits directly to `https://formsubmit.co/ajax/lochanadisala2003@gmail.com` (requires clicking FormSubmit's one-time activation email on the first submission).

---

## 5. Version 1 Scope vs. Version 2 Roadmap

### Version 1 (Current)
- **Included:** `Navbar`, `Hero` (typographic + `system_architecture.flow` card, no photo), `About` (USJ 2022–2026), `Skills` (4 capability pillars aligned to Data, AI/ML, Forward Deployed, and Core Engineering), `Projects` (4 curated projects led by `Vouch AI`, with theme-matched sumi-e illustrations in `public/projects/`), `Blog` (3 Medium articles with theme-matched sumi-e illustrations in `public/blog/`), `Contact`, `Footer`, and `LB` Hanko-inspired `favicon.svg`.
- **Intentionally Omitted in v1:** End-to-End Data Pipeline case study (awaiting user details), `Veracity Digital` Data Engineering internship entry, dedicated Client-Handling section, and `public/resume.pdf` CV download button.

### Version 2 (Planned Next)
1. **Projects Section (`src/components/Projects.tsx`):** Add curated Data Engineering, AI/RAG, and Forward Deployed case studies (problem, architecture, measurable impact, tech stack, GitHub/live links) and restore `Projects` in `Navbar.tsx`.
2. **Experience & Client-Handling:** Add **Veracity Digital** (Data Engineering Intern) and Forward Deployed / client-handling capabilities (technical discovery, scoping, stakeholder communication, production handoff).
3. **Resume / CV:** Add `public/resume.pdf` and a clean download link in `Hero.tsx` or `About.tsx`.
4. **Learning Tracker (Optional):** Track upcoming Data & AI Engineering topics (e.g., lakehouse formats like Iceberg/Delta, streaming, LLM evaluation) cleanly if desired.
