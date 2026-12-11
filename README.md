# Lochana Bandara — Portfolio

A minimalist, Swiss paper-inspired personal portfolio for **Lochana Bandara**, a final-year Computer Engineering undergraduate at the University of Sri Jayewardenepura focused on **Forward Deployed Engineering**, **Data Engineering**, and **AI Engineering**.

**Live Site:** [lochanabandara.com](https://lochanabandara.com)

## Features

- **Swiss Editorial Design:** Warm paper canvas (`#F2EFE9`), tonal card elevation (`#FAF8F4`), deep charcoal ink (`#141413`), and hairline dividers (`#DCD7CC`).
- **Editorial Typography:** Paired `Newsreader` (display serif), `Plus Jakarta Sans` (body), and `JetBrains Mono` (technical metadata & tags) via `next/font/google`.
- **SEO-First Static Architecture:** Full Next.js `Metadata`, OpenGraph & Twitter cards, `Person` + `WebSite` JSON-LD structured data, `sitemap.xml`, and `robots.txt`.
- **Domain-Aligned Capabilities:** Skills organized by Data Engineering, AI & ML Engineering, Forward Deployed & Production Systems, and Computer Engineering Foundations.
- **Static Export:** Built for zero-cost deployment on GitHub Pages with custom domain support (`CNAME`).

## Tech Stack

- **Framework:** Next.js 14 (`output: 'export'`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Deployment:** GitHub Pages via GitHub Actions

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation & Local Development

```bash
git clone https://github.com/LochanaBandara03/LochanaBandara03_portfolio.git
cd LochanaBandara03_portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build (Static Export)

```bash
npm run build
```

Static output is generated in the `out/` directory.

### Optional: Direct Contact Form via Web3Forms

By default, the contact form falls back to opening a pre-filled `mailto:` draft. To submit directly from the page without a backend:

1. Create a free access key at [web3forms.com](https://web3forms.com).
2. Add `NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here` to `.env.local` (and as a GitHub Actions repository variable/secret if deploying via CI).

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── globals.css     # Warm paper CSS tokens & hairline utilities
│   │   ├── layout.tsx      # Fonts, SEO Metadata, JSON-LD schema
│   │   ├── page.tsx        # Main landing page composition
│   │   ├── robots.ts       # Static robots.txt generation
│   │   └── sitemap.ts      # Static sitemap.xml generation
│   └── components/
│       ├── Navbar.tsx      # Sticky minimal navigation
│       ├── Hero.tsx        # Typographic hero + system architecture flow
│       ├── About.tsx       # Bio & USJ Computer Engineering education
│       ├── Skills.tsx      # 4 capability pillars (Data, AI/ML, Deploy, Core)
│       ├── Projects.tsx    # Curated AI & engineering projects
│       ├── Blog.tsx        # Medium articles grid
│       ├── Contact.tsx     # Copy-email + Web3Forms / mailto contact form
│       └── Footer.tsx      # Minimal footer & back-to-top
├── public/                 # Static icons & assets
├── .github/workflows/      # GitHub Pages static deployment workflow
├── CLAUDE.md               # Design system, style guide & v2 roadmap
├── next.config.js          # Static export configuration
├── tailwind.config.ts      # Paper/Ink/Accent theme tokens
└── package.json
```

## Author

**Lochana Bandara**

- Website: [lochanabandara.com](https://lochanabandara.com)
- GitHub: [@LochanaBandara03](https://github.com/LochanaBandara03)
- LinkedIn: [Lochana Bandara](https://www.linkedin.com/in/lochana-bandara-51a723232/)
- Medium: [@lochanabandara2003](https://medium.com/@lochanabandara2003)
