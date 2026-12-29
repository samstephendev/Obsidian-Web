# Obsidian Web

> A website & web application creation service — precision-built, minimal, and dark by design.

![Status](https://img.shields.io/badge/status-active-8b8b9a)
![License](https://img.shields.io/badge/license-MIT-1a1a1f)

**Est. 2026**

---

## About

Obsidian Web is a single-page marketing site for a website and web application development service. The design follows a dark, minimalist, premium aesthetic — near-black backgrounds, lavender gradient accents and soft glows, and a geometric crystal logo mark — built to reflect precision, craft, and modern engineering.

## Features

- **Hero section** — glowing headline, value proposition, call-to-action and browser mockup
- **Process** — four-step Discover → Design → Build → Launch overview
- **Services overview** — Website Design, Web App Development, E-commerce, and Maintenance/Support
- **Why Obsidian Web** — key differentiators at a glance
- **Portfolio grid** — screenshots of recent projects, linked to the live sites
- **Contact & social** — direct links to Instagram and email
- **Fully responsive** — tested from 320px budget phones to tablets and desktop, with 44px touch targets, notch-safe spacing and a full-screen mobile menu
- **Light on low-end phones** — background animation runs at a lower frame rate on phones, and stays still for data-saver and reduced-motion users
- **Dark theme** — obsidian black with a lavender crystal glow, cursor-follow card highlights and scroll reveals

## Tech Stack

- HTML5 / CSS3 / vanilla JavaScript *(or React, depending on setup)*
- Inline SVG icons (no external image dependencies)
- No build step required for the static version

## Getting Started

### Prerequisites

- A modern web browser
- (Optional) [Node.js](https://nodejs.org/) if running a local dev server or React build

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/obsidian-web.git
cd obsidian-web

# If using a static build — just open index.html
open index.html

# If using a Node/React setup
npm install
npm run dev
```

### Project Structure

```
obsidian-web/
├── index.html
├── styles.css
├── script.js
├── /assets
│   ├── logo.jpeg            # full logo
│   ├── logo-mark-64.jpg     # nav & footer mark
│   ├── logo-mark-256.jpg    # hero mark
│   ├── favicon-32.png
│   ├── apple-touch-icon.png
│   └── /work                # project screenshots
└── README.md
```

## Customization

| Element        | Location                          |
|----------------|------------------------------------|
| Colors/theme   | `styles.css` (`:root` variables) |
| Copy/content   | `index.html`                      |
| Logo/icon      | `assets/`                         |
| Social links   | Footer section in `index.html`    |

## Deployment

This is a static site and can be deployed to any static hosting provider:

- **Vercel** — `vercel deploy`
- **Netlify** — drag-and-drop the build folder or connect the repo
- **GitHub Pages** — enable Pages on the repo settings, point to `main`/`docs`

## Connect

- Instagram: [@obsidianwebofficial](https://instagram.com/obsidianwebofficial)
- Email: *your-email@obsidianweb.com*

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center"><em>Obsidian Web — built with precision.</em></p>
