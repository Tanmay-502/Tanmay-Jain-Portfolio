# Tanmay Jain — The Human Signal

A story-driven portfolio for a Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning. The site presents selected projects, engineering practice, professional experience, leadership, credentials, and contact information.

## Run locally

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The device preview remains available at /preview.html.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```

Run `npm start` after building to serve the production application locally. CI runs the same checks.

## Structure

- `src/app/` contains App Router pages, metadata, and discovery routes.
- `src/components/` contains the portfolio sections, case studies, and architecture explorer.
- `src/data/` contains profile, experience, credentials, project content, and discovery helpers.
- `src/styles/` contains shared SCSS tokens.
- `public/images/` contains approved portraits, credential imagery, and the social sharing image.
- `public/documents/` contains the public résumé and the original Bitsquad internship certificate.

Competition records live in `src/data/hackathons.ts`. Their certificates are in `public/documents/hackathons/`. The public CampusCrew quiz copy has its invitation codes redacted. The other four PDFs retain their supplied content.

The CampusCrew image is a cropped detail of the supplied ambassador card. The public crop excludes the UID and invite QR code. The Infosys Springboard credential is withheld pending confirmation of the recipient name.

## Publishing

Set `NEXT_PUBLIC_SITE_URL` to the confirmed HTTPS origin before building. This enables canonical URLs, absolute social sharing images, and sitemap URLs. No production domain has been confirmed. The site can be built without this setting.

Deploy to a host that supports Next.js. Install with `npm ci`, build with `npm run build`, and run `npm start` for a self-hosted Node.js deployment. Hosting and domain configuration remain separate steps.

## Design and accessibility

The site uses locally bundled Space Grotesk, Inter, and IBM Plex Mono, SCSS Modules, and a restrained GSAP entrance. It includes semantic sections, keyboard navigation, visible focus indicators, reduced-motion support, responsive imagery, and a skip link. Project workflow illustrations are labeled as illustrations.

## Content and contact

Portraits and portfolio content belong to Tanmay Jain. Contact [Tanmay on LinkedIn](https://www.linkedin.com/in/tanmay-jain09) or [GitHub](https://github.com/Tanmay-502). Third-party dependencies remain subject to their licenses.
