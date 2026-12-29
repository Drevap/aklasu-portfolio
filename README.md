# Aklasu Kwesi Christopher — Portfolio & Freelance Developer Website

A modern, mobile-first React portfolio built with Vite and clean CSS. Uses a dark-slate (`#0F172A`) default theme with electric-blue accents and a persistent dark/light mode toggle.

## Getting started

```bash
npm install
npm run dev      # local development server
npm run build    # production build in dist/
npm run preview  # preview the production build
```

Requires Node.js 18+ (20+ recommended).

## What's included

- **Sticky navbar** with smooth-scroll section links, active-section indicator, theme toggle, mobile hamburger menu, and a working **Download CV** button (`public/aklasu-kwesi-christopher-cv.pdf`).
- **Hero** highlighting HTML5, CSS3, JavaScript (ES6+), React, and AI-assisted development workflows, with `View Projects` and `Hire Me` CTAs.
- **Filterable projects grid** (`All`, `React`, `Flutter`, `HTML/CSS`) featuring the React To-Do List App, Mobile Traffic Management App, Responsive Blog Page, and CSS Revision Project.
- **Services I Offer**: Responsive Website Development, Website Maintenance & Bug Fixes, and Technical Support / Network Setup.
- **Experience & Education timeline**: Drevap internship (2023–2025), HND in Computer Science at Accra Technical University (Expected 2026), and Claude Academy certifications (Claude 101, Claude Code 101, Claude Code in Action).
- **Contact section** with a direct "Email Me Directly" `mailto:` button and a validated form that opens a pre-filled email addressed to `christopherkwesiaklasu@gmail.com`, plus email copy, GitHub, and LinkedIn links. Since this is a static site, messages are delivered through the visitor's email app — connect a form service such as Formspree or Netlify Forms if you later want in-page submissions without an email client.

## Customizing links and content

All site copy, project links, and social URLs live in `src/data.js`. The GitHub project links currently point to `https://github.com` as a safe placeholder — replace them with your exact repository URLs (and update the CV PDF in `public/` with your latest details) before publishing.

Theme colors are defined as CSS custom properties at the top of `src/styles/index.css`.
