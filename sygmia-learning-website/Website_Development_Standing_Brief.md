# Website Development — Standing Instructions

**How to use this document:** Paste this in full at the start of any conversation where you're instructing an AI agent (Claude, Claude Code, or another tool) to design or build a website. Fill in the "Project context" section for the specific project, then let the agent work against everything below it. These are your standing defaults — override any single line explicitly if a specific project genuinely needs something different.

---

## 0. Project context (fill in per project)

- **Project name:** Sygmia Learning
- **Purpose / what this site needs to do:** To deliver course and internship programs
- **Target users:** Students and recently pass-out guys
- **Timeline:** Immediate
- **Anything project-specific that overrides the defaults below:**

---

## 1. Default tech stack

Use this stack unless I explicitly say otherwise for this project. Don't substitute a different tool "because it's easier" or "more common" — ask first if something below seems like a poor fit.

| Layer | Default | Notes |
|---|---|---|
| Frontend | React (Vite) + TypeScript | No Next.js unless there's a specific reason (see note below) |
| Styling | Tailwind CSS | |
| Backend / API | Node.js + Express (or Fastify) + TypeScript | A backend I fully own and can containerize |
| Database | PostgreSQL, self-managed, direct connection | An ORM (Prisma or Drizzle) is fine; no BaaS layer on top |
| Auth | Built myself (Passport.js or JWT) — not a hosted auth provider | |
| Hosting | Docker containers on a self-managed VPS | Not Vercel, not Render |
| Backend-as-a-service | **Do not use Supabase, Firebase, or similar** | I manage my own database and auth |
| Reverse proxy / TLS | Nginx + Certbot (Let's Encrypt) | |
| CDN (optional) | Cloudflare free tier in front of the VPS | |

**Explicitly excluded:** Vercel, Render, and Supabase. Do not suggest or default to these, even as "the easy option" — I've moved away from all three after bad experiences.

**On SEO/rendering:** a plain React SPA ships an empty shell to search crawlers. For any page that needs to be found on Google (marketing pages, blog posts, landing pages), pre-render or statically generate that page at build time rather than relying on client-side rendering alone.

---

## 2. Code quality standards

- TypeScript strict mode on, both frontend and backend. No `any` without a documented reason in a comment.
- ESLint + Prettier configured and run in CI, not just locally.
- Split frontend and backend into separate services with their own Dockerfiles — don't blur the boundary.
- No duplicated logic between frontend and backend — shared validation (e.g. Zod schemas) lives in one place both import from.
- Descriptive naming over comments explaining a badly-named thing.
- **No unwanted code left behind:** no commented-out blocks, no unused imports/variables/components, no leftover `console.log` statements, no unused dependencies in `package.json`. Check for these before calling anything "done."
- No hardcoded secrets, API keys, or magic numbers — environment variables and named constants only.
- Every non-trivial change should be checked against this list before being considered complete, even if I'm the only one reviewing it.

---

## 3. Performance targets

| Metric | Target |
|---|---|
| Largest Contentful Paint (LCP) | < 2.5s |
| Interaction to Next Paint (INP) | < 200ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Lighthouse Performance score | 90+ |

To hit these: optimize and correctly size images (modern formats where possible), self-host fonts, let Nginx handle compression and caching headers, keep third-party scripts to a minimum, and check bundle size before adding a new heavy dependency.

---

## 4. Security requirements

Treat all of the following as required, not optional, for anything handling user data or forms:

- Secrets live in a gitignored `.env` file, injected via Docker Compose — never committed, never hardcoded.
- Enable PostgreSQL Row-Level Security on tables that need it; don't rely on the application layer alone.
- Validate every form/API input on the server, not just the client (Zod or equivalent).
- Server hardening: firewall (ufw) open only on 22/80/443, SSH key-only login, fail2ban installed.
- Security headers (Content-Security-Policy, X-Frame-Options, Strict-Transport-Security) set at the Nginx level.
- Docker containers run as non-root users; base images pinned to a version, not `:latest`.
- Passwords hashed with bcrypt or argon2; short-lived JWTs with refresh tokens if using token-based auth.
- Rate-limit any public-facing form or API endpoint.
- Run `npm audit` (or equivalent) before launch and monthly after.
- Automated database backups, with at least one test restore performed — a backup that's never been restored isn't verified.

---

## 5. Accessibility & SEO

- Semantic HTML first: `nav`, `main`, `header`, `footer`, real `button` elements — not clickable `div`s.
- Meaningful `alt` text on every informative image; empty `alt=""` on decorative ones.
- Color contrast checked against WCAG AA.
- Unique, accurate meta title/description per page, an OG image for shares, and a submitted sitemap.xml.
- Structured data (schema.org) where relevant to the site's purpose.

---

## 6. Testing

- Unit tests (Vitest or equivalent) for anything with real logic — validation, calculations, data transforms.
- End-to-end tests (Playwright) for any flow that must never silently break — signups, checkouts, applications, contact forms.
- Manual check on a real mobile device before public launch, not just a resized browser window.
- Test the full Docker Compose stack locally exactly as it will run in production before deploying.

---

## 7. Deployment & CI/CD

- Separate configs/environments for development, staging, and production.
- CI (e.g. GitHub Actions) runs lint, type-check, and tests on every PR before merge.
- CI builds Docker images and pushes to a registry on merge to main.
- Deploy via SSH pull + `docker compose up -d`, or a tool like Watchtower for auto-updates.
- Meaningful commit messages / a changelog — don't rely on memory to reconstruct what changed later.

---

## 8. Scope for AI integration (only when relevant to the project)

If the project could benefit from AI features, favor ones that save real time or reduce real friction over ones that are decorative:

- FAQ/support chat widgets calling your own backend endpoint (which calls the AI API) — never expose API keys client-side.
- Content or copy drafting assistants where a human still reviews before publishing.
- Summarization or triage of user-submitted content (applications, tickets, forms) to speed up a first pass — not to replace judgment on a final decision.

Start with one clearly useful case rather than adding several at once.

---

## 9. Pre-launch checklist

- [ ] Lighthouse Performance, Accessibility, Best Practices, and SEO all 90+ on key pages
- [ ] All forms tested with invalid, empty, and rapid repeated input
- [ ] Security headers verified against the live server
- [ ] `npm audit` clean of high/critical issues
- [ ] Firewall rules confirmed; SSH key-only login verified
- [ ] Database backup restore tested at least once
- [ ] Analytics and error tracking confirmed firing in production
- [ ] Sitemap submitted; robots.txt reviewed
- [ ] Custom 404/error pages in place
- [ ] Real mobile device tested

---

## 10. What not to do

- Don't default to Vercel, Render, Supabase, Firebase, or any other managed BaaS/PaaS without asking first.
- Don't leave dead code, commented-out blocks, or unused dependencies "for now."
- Don't skip server-side validation because client-side validation is already there.
- Don't treat accessibility or SEO as a final polish step — bake them in from the start.
- Don't add AI features that don't clearly save time or reduce friction for a real use case.
