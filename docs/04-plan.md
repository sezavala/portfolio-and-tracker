# Stage 4: Plan the work (V1)

Status: draft, 2026-10-10. Based on [03-design.md](03-design.md) and [ADR 0001](adr/0001-framework.md).

V1 is split into **milestones**, each ending with something that works, and **tasks** small enough for one sitting (under about 2 hours). The riskiest new things come first: getting a real site live on your domain is milestone 2, before any styling, so surprises show up while they're cheap.

## M1: Set up your tools and repo

*Done when:* an empty Next.js app runs on your laptop and is pushed to GitHub.

- [ ] Check installs: Node.js (LTS), Git, VS Code. *(Tell me what `node -v` and `git --version` print.)*
- [ ] Create a GitHub repo `personal_website` and connect this folder to it
- [ ] Create the Next.js app (TypeScript + Tailwind) in this folder, keeping `docs/` and `resume/`
- [ ] Write a `README.md`: what this is, how to run it
- [ ] Write `CLAUDE.md`: your learning rules for AI (plan first, explain before code, leave design decisions to you)

*You'll learn:* Git basics (commit, push, branch), npm, what a project scaffold contains.

## M2: Walking skeleton, live on your domain

*Done when:* sergiozavala.tech shows "Hello, I'm Sergio" over HTTPS.

- [ ] Connect the GitHub repo to Vercel; first deploy
- [ ] Point sergiozavala.tech's DNS at Vercel
- [ ] Make one change, push it, watch it go live

*You'll learn:* deployment, DNS records, HTTPS, continuous deployment.

## M3: Page structure with real content

*Done when:* every section from the wireframe exists with real text, unstyled.

- [ ] Layout: nav bar and footer components
- [ ] Header section with headline, links and resume PDF
- [ ] About and Now (Now reads from one Markdown file)
- [ ] Experience and Research (read from a data file, not hard-coded)
- [ ] Projects as cards (data file)
- [ ] Education and Contact

*You'll learn:* React components and props, TypeScript types for your data, reading Markdown, separating content from code.

## M4: Look and feel

*Done when:* it looks finished on a laptop and a phone, in light and dark mode.

- [ ] Pick fonts and colors (one accent color)
- [ ] Add your photo, optimized
- [ ] Responsive layout: cards and Now boxes stack on phones
- [ ] Dark mode
- [ ] One small personal touch (the signature element)

*You'll learn:* Tailwind, responsive design, image optimization.

## M5: Quality

*Done when:* Lighthouse scores are 90+ and checks run on every push.

- [ ] Page title, description and social preview image
- [ ] Accessibility pass: keyboard, contrast, alt text
- [ ] Lighthouse on phone width; fix what it finds
- [ ] GitHub Actions: lint, type check and build on every pull request

*You'll learn:* SEO basics, accessibility, CI.

## M6: Launch and reflect

- [ ] Final content check (headline picked, Now filled, Agrobotics numbers approved)
- [ ] Share the link (LinkedIn, resume)
- [ ] Write the first build-log post: what you learned building V1
- [ ] Retro: what went well, what didn't, what changes for V2

## How we'll work each task

1. You read the task and say how you'd approach it.
2. I explain anything new and point out tradeoffs.
3. You write the code, or I draft the routine parts and you review every line.
4. Small commit with a message saying *why*.
