# Enhancement notes

This pass keeps the existing portfolio sections and project information while adding:

- A transparent full-body hoodie portrait in the hero section, with the previous orbital visual treatment retained.
- The refreshed seated neon-platform portrait in the Contact section, without duplicate CSS rings or floor platforms.
- Full-width fixed navigation, active section highlighting, keyboard-dismissable mobile menu and scroll progress.
- A keyboard skip link, stronger focus visibility and reduced-motion fallbacks.
- Social and email links configured through Vite environment variables rather than non-working placeholder profiles.
- Updated page metadata and a custom SVG favicon.

Before deployment, copy `.env.example` to `.env`, add your real public contact details, and verify the content in `src/data.js` and your latest CV PDF.
