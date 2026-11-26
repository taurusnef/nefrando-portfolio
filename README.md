# NEFRANDO — Personal Portfolio

Editorial portfolio site for Nefrando, built with Next.js 15 (App Router), TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Node 20 or newer.

## Where things live

| Path | What |
|---|---|
| `src/data/site.ts` | All editable text: nav links, hero copy, image paths |
| `src/app/globals.css` | Colour tokens (`bg-charcoal`, `text-cream`, `text-orange`, `border-line`, …) and type styles |
| `src/components/layout/SiteHeader.tsx` | Sticky header + mobile menu |
| `src/components/sections/Hero.tsx` | Hero section |
| `src/components/sections/CreativeProcess.tsx` | My Creative Process cards |
| `src/data/projects.ts` | Project list (add a project here; thumbnails go in `public/images/projects/<slug>/`) |
| `src/components/sections/FeaturedProjects.tsx` | My Projects section |
| `src/components/ui/Carousel.tsx` | Reusable carousel (3/2/1 per view, arrows, drag, swipe, keyboard, dots) |
| `src/components/projects/` | Project card, designed cover (shown when a project has no thumbnail) and the project detail page |
| `src/app/projects/[slug]/page.tsx` | Project detail pages, one per entry in `projects.ts` (static, with their own SEO metadata) |
| `src/components/sections/AboutMe.tsx` | About Me (text in `site.ts` → `about`) |
| `src/data/skills.ts` | Skills list, grouped; "Used in" is worked out from project tags |
| `src/components/sections/Skills.tsx` | Skills & Technologies grid |
| `src/components/ui/brandIcons.ts` | Tech logos from Simple Icons (CC0) |
| `src/components/sections/Contact.tsx` | Contact section (details in `site.ts` → `contact`) |
| `src/components/layout/SiteFooter.tsx` | Footer, shown on every page |
| `src/components/providers/MotionProvider.tsx` | Framer Motion settings (respects reduced motion) |
| `src/fonts/` | Self-hosted Archivo (variable) and IBM Plex Mono, OFL-1.1 |
| `public/images/` | Brand, hero, process, about and project images |

`public/images/branding/nefrando-mark.png` is the cropped transparent brand mark used in the header and favicon.

Contact details live in `contact` in `src/data/site.ts`. An empty one is hidden on the live site; in `npm run dev` a dashed reminder shows where it goes.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the live domain (e.g. `https://nefrando.com`) in your host's environment settings. It's used for social preview images, the canonical URLs, `sitemap.xml` and `robots.txt`.

The site is fully static (every page is prerendered), so it runs on Vercel, Netlify or any Node host with `npm run build && npm start`.

## Filling in project pages

Each section of a project page appears only when its field in `src/data/projects.ts` is filled in:

| Field | Section / element |
|---|---|
| `overview` | Overview (paragraphs) |
| `problem`, `objectives` | Problem & objectives |
| `process` | Development process (`{ title, text }` steps) |
| `focus` | Key features & focus |
| `tags` | Technology stack (or Topics when `tagsAreTopics: true`) |
| `screenshots` | Screenshots (`{ src, width, height, alt, caption? }`) |
| `notes` | Development notes |
| `status`, `liveUrl`, `githubUrl` | Status row and Live demo / GitHub buttons |
| `thumbnail` | Card image and the large page image (replaces the designed cover) |

## Build stages

1. Header + Hero ✅
2. My Creative Process ✅
3. Featured Projects + carousel ✅
4. Project detail pages ✅
5. About Me + Skills ✅
6. Contact + Footer ✅
7. Final QA and production checks ✅
