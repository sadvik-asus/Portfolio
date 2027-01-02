# Vadla Sadvik Kumar - Personal Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Personal portfolio website built with React, Vite, and Framer Motion to showcase my AI/ML, Security, Networking, and Full-Stack projects, internship experience, and certificates.

## Features

- **Light & Dark Theme Toggle**: Sticky navbar toggle with `localStorage` persistence and theme-adaptive CSS variables and canvas colors (dark mode by default).
- **Interactive Hero & Particle Network**: Cursor-reactive HTML5 canvas network background, animated letter-by-letter heading, typing role switcher, direct resume download, and social links (Email, LinkedIn, GitHub, Instagram).
- **Email Provider Chooser Modal**: Clicking **Email** or **Email me** opens an accessible dialog to compose via **Gmail**, **Outlook**, **Default Mail App (`mailto:`)**, or **copy the email address** to clipboard.
- **Filterable Projects & 3D Tilt Cards**: Filter projects by category (`All`, `AI/ML`, `Security`, `Networking`) with animated layout transitions, 3D perspective tilt, and cursor-tracking radial spotlights.
- **Experience & Certificates**: Internship timeline (SmartBridge Pega & AICTE-Edunet IBM SkillsBuild) and verified certificates (internship completions and Code Unnati courses).
- **Responsive & Accessible Motion**: Ambient cursor glow (`CursorGlow`) plus hover effects across cards, buttons, tags, and nav links, with `prefers-reduced-motion` support.

## Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) + inline SVG brand icons
- **Styling**: Vanilla CSS (`src/index.css`) using custom properties
- **Linting & CI/CD**: [oxlint](https://oxc.rs/) + GitHub Pages deployment via `.github/workflows/deploy.yml`

## Project Structure

```text
├── public/
│   ├── Sadvik_Kumar_Resume.pdf
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.jsx        # Layout, sections, theme toggle, particle canvas, email modal
│   ├── data.js        # Profile links, skills, timeline, projects, certs, stats
│   ├── index.css      # Theme variables, hover transitions, modal & card styles
│   └── main.jsx       # React entry point
├── .github/workflows/deploy.yml
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)

### Commands

```bash
git clone https://github.com/sadvik-asus/Portfolio.git
cd Portfolio
npm install
npm run dev       # Start local dev server
npm run lint      # Run oxlint
npm run build     # Build production bundle into dist/
npm run preview   # Preview production build locally
```

## Connect with Me

- **Email**: [vadlasadvik99@gmail.com](mailto:vadlasadvik99@gmail.com)
- **GitHub**: [@sadvik-asus](https://github.com/sadvik-asus)
- **LinkedIn**: [linkedin.com/in/sadvikkumar](https://www.linkedin.com/in/sadvikkumar)
- **Instagram**: [@blexed._sadvik](https://www.instagram.com/blexed._sadvik)
