# Stage 2: Requirements and scope

Status: approved, 2026-10-09. Based on [01-understand.md](01-understand.md).

## The release plan

The site ships in small versions. Each one is usable on its own, and each teaches a new layer of web engineering.

| Version | Name | What you can do after it ships | Main things you'll learn |
| --- | --- | --- | --- |
| **V1** | Shareable portfolio | Send recruiters and researchers a link | HTML/CSS, React components, routing, Markdown content, deploying, domains |
| V2 | Private core | Log in, manage tasks, see a Today view and your own calendar | Auth, databases, SQL, Row Level Security, forms |
| V3 | Live bridge | Reading list and learning logs, with public items showing on the site; GitHub activity | Data visibility rules, APIs, caching |
| V4 | Learning hub | OMSCS plan, pre-OMSCS learning path, per-project learning logs | Data modeling, relations between tables |
| V5 | Life + AI | Car maintenance with overdue warnings, AI helper for weekly review and what to learn next | Date math, scheduled jobs, LLM APIs |

The order follows one rule: **ship something useful early, and put the riskiest new skill in its own version.**

## V1 requirements (the MVP)

Written as **user stories**: who wants what, and why. Each has **acceptance criteria**, the checks that prove it's done.

**Must have**

1. **Headline.** As a recruiter, I see who Sergio is and what he does within 5 seconds of landing.
    - Name, one-line headline, short intro visible without scrolling, on laptop and phone.
2. **Projects.** As a recruiter or researcher, I can scan 2 or 3 projects and open one for detail.
    - Each card: title, one-line result, tech used, image or diagram.
    - Each project page: problem, what I built, a diagram, what I learned, links.
3. **Experience.** As a recruiter, I can see my work and education history.
    - Timeline of roles and school, newest first, including OMSCS (starting Spring 2027).
4. **Resume and contact.** As a recruiter, I can download my resume and reach me in one click.
    - Resume PDF link, email, GitHub, LinkedIn, all visible from every page.
5. **Now.** As a researcher, I can see what Sergio is reading, learning and building right now.
    - A "Now" section with 3 short lists and a "last updated" date.
    - V1: edited by hand in one Markdown file. V3 makes it automatic.
6. **Creative look.** As any visitor, the site feels personal and memorable but stays easy to read.
    - One signature visual element, consistent colors and type, dark and light mode.

**Should have** (in V1 if time allows)

7. **Build log.** As a curious engineer, I can read short posts about what Sergio learned building things.
8. **Creative gallery.** As any visitor, I can browse Sergio's creative work. *(Depends on the open question about what creative work to show.)*

**Won't have in V1** (on purpose)

- Login, database, private hub, calendar, car tracking, AI features.
- Automatic Now updates and GitHub feed (V3).
- Blog comments, analytics dashboards, contact forms (email link is enough).

## Non-functional requirements

These describe *how well* it works rather than *what* it does.

- **Fast:** pages load in under 2 seconds on a phone; Lighthouse performance score 90 or higher.
- **Accessible:** keyboard navigation, readable contrast, alt text on images (WCAG AA).
- **Works everywhere:** looks right from phone width (375 px) to a wide monitor.
- **Findable:** proper page titles and descriptions so Google and LinkedIn previews look good.
- **Cheap:** $0 to $20 a month including the domain.
- **Easy to update:** adding a project or updating Now means editing a Markdown file, not code.
- **Understood:** I can explain every file in the repo.

## Assumptions to check after V1 ships

- Recruiters click projects before the resume.
- A hand-edited Now section is enough until V3.

## Concepts used in this doc

- **User story:** "As a [person], I want [thing], so that [reason]." Keeps features tied to a real need.
- **Acceptance criteria:** concrete checks that decide when a story is done. No criteria, no "done".
- **MoSCoW:** Must / Should / Could / Won't. Sorting by this is how you cut scope without arguing.
- **Functional vs non-functional:** what it does vs how well it does it (speed, security, cost).
- **MVP:** the smallest version that delivers real value. V1 isn't the whole vision, it's the first useful slice.
