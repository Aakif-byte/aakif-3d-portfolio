# Aakif Ahamed — Developer Portfolio

A responsive React + Vite portfolio with a dark cinematic theme, cyan accents, animated interactions, project cards, skills, experience, a full-width fixed navigation bar and a neon contact section.

## Requirements

- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Add your contact links

Open `.env` and add your public details:

```env
VITE_CONTACT_EMAIL=you@example.com
VITE_GITHUB_URL=https://github.com/your-username
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-profile/
```

Only configured social links are displayed. The project does not ship fake GitHub or LinkedIn profile URLs. Restart the Vite server after editing `.env`.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Add the same `VITE_CONTACT_EMAIL`, `VITE_GITHUB_URL` and `VITE_LINKEDIN_URL` values under Project Settings → Environment Variables.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Redeploy after changing environment variables.

## Personalize before publishing

- `src/data.js`: verify project descriptions, dates, skills and statuses.
- `public/Aakif-Ahamed-CV.pdf`: replace with your latest CV if needed.
- `.env`: add your real email and social profiles.
- `public/images/`: replace any image with a newer optimized asset if desired.

## Character images

- `aakif-hoodie-cutout.png` is the transparent full-body hero portrait.
- `aakif-working-macbook.png` is used in the Skills / Toolkit section.
- `aakif-tech-showcase.png` is used in the Experience section.
- `aakif-sitting.png` is the transparent neon-platform Contact portrait.

The portrait float effects are lightweight CSS/Framer Motion animations. A still PNG does not provide real blinking, facial movement or skeletal animation. For those, use a rigged animated GLB model with suitable idle animation clips.

## Accessibility and navigation

The site includes a keyboard skip link, visible focus treatment, an active section indicator in the navigation, Escape-to-close mobile navigation, a scroll progress indicator and reduced-motion fallbacks.
