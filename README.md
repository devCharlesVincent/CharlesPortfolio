# Charles Vincent Areola — Portfolio

A futuristic, animation-driven personal portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, GSAP-style scroll reveals, and a React Three Fiber tech-stack visualization.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

Everything content-related lives in **`src/content/*.ts`** — no database, no CMS. Edit these files directly and the site updates:

| File | Section |
|---|---|
| `profile.ts` | Hero copy, bio, vision/mission, availability, stats |
| `skills.ts` | Skills tab categories + percentages |
| `projects.ts` | Featured project case studies |
| `experience.ts` | Timeline (internship, capstone, competitions) |
| `education.ts` | Degrees, capstone summary, coursework |
| `certificates.ts` | Scholarships / awards / competition entries |
| `services.ts` | Services grid |
| `testimonials.ts` | Testimonial carousel |
| `achievements.ts` | Animated stat counters |
| `socials.ts` | Social links + GitHub username used by the live GitHub widget |
| `tech-cloud.ts` | Items in the 3D tech-stack sphere |
| `content/blog/*.mdx` | Blog posts (frontmatter: `title`, `excerpt`, `date`, `category`, `cover`) |

### What's still a placeholder

Search the codebase for `isPlaceholder: true` / `[PLACEHOLDER]` to find everything that needs real content before launch:

- **Headshot photo** — replace `public/avatar-placeholder.svg`, then update `avatarUrl` in `profile.ts`.
- **Résumé PDF** — `public/resume.pdf` already contains your real résumé; replace it if it changes.
- **Social links** — `GitHub`, `LinkedIn`, `Facebook`, `Instagram`, `X` in `src/content/socials.ts` are placeholder URLs (only Email is real). Update `githubUsername` too — it drives the live contribution graph and latest-repos widget.
- **Third project card** and **all testimonials** are explicitly marked as placeholders.
- **Relevant coursework** list in `education.ts` was inferred, not sourced from your résumé — adjust as needed.

## Contact form email delivery

The contact form POSTs to `app/api/contact/route.ts`, which validates with Zod and sends mail via [Resend](https://resend.com). Without an API key the form still validates and responds successfully (202), it just doesn't deliver — you'll see a console warning. To enable real delivery:

1. Create a Resend account and API key.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
3. Verify a sending domain in Resend (or keep the `onboarding@resend.dev` sender for testing) and update the `from` address in `route.ts` if needed.

## Deferred / Phase 2

These were intentionally left out of this build (see project plan) since each needs its own service and setup:

- AI chatbot
- Database-backed admin panel / CMS
- Visitor analytics dashboard
- Calendar booking integration
- Real newsletter backend

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · React Three Fiber / drei · Radix UI primitives · react-hook-form + Zod · next-mdx-remote · next-themes · Resend

## Deploying

Deploy-ready for [Vercel](https://vercel.com/new). Set `RESEND_API_KEY` as an environment variable in your Vercel project settings once you're ready for the contact form to deliver mail.
