# Codewithmonk portfolio

Freelance software engineering portfolio for Adedeji Ifedayo Michael (Codemonk). Built with the Next.js App Router.

## Run locally

```bash
npm install
npm run dev
```

The home page is implemented in `app/page.jsx`. The supplied crest and studio photos live in `public/assets/` and are used with `next/image`.

## Routes

- `/` — portfolio home
- `/work` — project index
- `/work/[slug]` — project case studies
- `/consulting` — services
- `/contact` — contact form

## Deployment

The Vercel project is connected to `dejidee0/codewithmonk`; pushes to `main` trigger production deployments.

## Notes

- Project cards use original project visuals; the BlueSand card also uses the supplied homepage screenshot.
- Scroll reveal motion respects reduced-motion preferences.
