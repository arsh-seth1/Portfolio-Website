# Arsh Seth — Portfolio

Production-ready personal portfolio for **Arsh Seth**, Senior Software Engineer / Full Stack / AI Engineer.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Vercel-ready

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected).
4. Deploy.

Update `src/data/site.ts` `url` to your production domain after deploy.

## Content

All profile content lives in `src/data/`:

- `site.ts` — identity, SEO, social
- `experience.ts` — work history
- `projects.ts` — selected work
- `skills.ts` — skill taxonomy
- `education.ts` — education & certifications
