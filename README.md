# Tanmay Jain — Portfolio

A responsive portfolio for Tanmay Jain, a CSE (AI & ML) undergraduate building applied AI products. It presents selected work, experience, credentials, and contact information.

## Creative direction

The design pairs a dark canvas and cyan accents with large typography, editorial spacing, and restrained motion. Project visuals illustrate the work, and Quill’s interactive architecture traces its public backend modules.

## Preview

![Desktop home preview](docs/desktop-home.png)

<img src="docs/phone-home.png" alt="Phone home preview" width="240" />

Run the project locally to explore the interactive device preview at `/preview.html`. A production website URL has not been confirmed.

## Features

- Responsive Home, Work, Experience & Achievements, About, and Contact sections
- Dedicated case studies for Quill, ExamSaarthi, Vasool, and Leo
- Interactive Quill architecture with links to the corresponding source modules
- Public résumé download and professional contact links
- Reduced-motion support, keyboard navigation, and a skip link
- Page metadata, structured profile data, and optional sitemap generation

## Stack

Next.js, React, TypeScript, SCSS Modules, and GSAP. Fonts are bundled through Fontsource.

## Project structure

```text
src/app/          Next.js pages, metadata routes, and global styles
src/components/   Portfolio sections and case study components
src/data/         Public profile and project content
src/styles/       Shared SCSS tokens
public/           Images, public résumé, and local preview utility
docs/             Approved home preview captures
```

## Installation and development

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` or `http://localhost:3000/preview.html` for the desktop and phone preview controls.

## Production build

```sh
npm run typecheck
npm run build
npm start
```

The project has no separate lint script. CI installs dependencies, checks types, and builds the application.

## Environment

The site runs without environment variables. To generate absolute sitemap and discovery URLs, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before building.

## Deployment

Use a hosting environment that supports Next.js. Install with `npm ci`, build with `npm run build`, and start with `npm start` when using a self-hosted Node.js server. Set the optional site origin in the hosting environment before building. No deployment is configured in this repository.

## Accessibility and performance

The interface includes semantic sections, keyboard-accessible controls, visible focus states, and reduced-motion handling. Local WebP images and bundled fonts keep the visual assets independent of third-party image and font requests.

## Credits and contact

Portfolio content and approved photographs belong to Tanmay Jain. Project links and credential information are included in the site. Contact [Tanmay on LinkedIn](https://www.linkedin.com/in/tanmay-jain09) or [GitHub](https://github.com/Tanmay-502).

Original portfolio content and personal photographs are reserved. No general reuse license is granted. Third-party dependencies remain subject to their respective licenses.
