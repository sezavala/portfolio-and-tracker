# Stage 1: Understand

Status: approved for V1, 2026-10-09. Revisit after using the site.

## Problem statement

I'm a robotics software engineer moving into perception. Recruiters, researchers and curious engineers need a quick, trustworthy way to see what I can do and what I'm working on right now, and today there's no single place that shows it. Separately, my own life (work, OMSCS, side projects, learning, car, deadlines) is spread across my head and a dozen apps, so I lose track of priorities.

**One site, three parts:**

1. **Public portfolio:** who I am, what I've built, what I'm learning, with a creative look that makes people stay.
2. **Live bridge:** things I log privately (papers, learning, GitHub work) can be marked public and show up automatically on the public side.
3. **Private hub:** my tasks, smart calendar, priorities, learning paths and personal tracking, with an AI helper that suggests what to do next.

## Who it's for

| Person | What they want | What they do in 30 seconds | Success looks like |
| --- | --- | --- | --- |
| Recruiter / hiring manager | Can he do the job? | Reads headline, scans 2 or 3 projects, finds resume | Opens resume or contacts me |
| Researcher / professor | Is he serious about research? | Checks what I'm reading and building, my terrain project | Reads a project write-up, emails me |
| Curious engineer | What's interesting here? | Browses projects, build log, art | Stays, follows GitHub |
| Me (private) | What should I do today, this week, this term? | Opens Today view | Nothing important is forgotten or overdue |

## How I'll know it works (success measures)

- A recruiter can find my top projects and resume in under 30 seconds.
- The "Now" section updates without me editing the website code.
- I open the private hub most days instead of other apps.
- Nothing in my tracker (car, OMSCS, deadlines) goes overdue without a warning first.
- I can explain every line of code in it.

## Brainstorm (everything, not filtered yet)

Stage 2 is where we cut this down to an MVP. For now, more is fine.

**Public**

- Hero: one-line headline, short intro, photo or artwork
- Projects as case studies (problem, what I built, a diagram, what I learned)
- Experience timeline (work, school, OMSCS)
- **Now:** currently reading (papers), currently learning, recent GitHub activity
- Build log: short posts on what I learned building things
- Creative / art gallery
- Resume (PDF), contact, links (GitHub, LinkedIn, Google Scholar later)

**Live bridge**

- Every private item has a visibility setting: private by default, public only when I choose
- Reading list: paper title, link, status (to read / reading / done), my one-line takeaway
- Learning log entries per project, with "publish to build log"
- GitHub activity pulled automatically from the GitHub API

**Private hub**

- Today view: tasks due, events, study block, anything overdue
- Tasks and priorities across areas (Agrobotics prep, OMSCS, side projects, personal)
- Smart calendar: deadlines from every module land on it automatically
- OMSCS: course plan, term dates, assignment deadlines
- Pre-OMSCS learning path: ordered topics with progress
- Learning log per project: date, what I did, what I learned, open questions
- AI helper: reads my logs and plans and suggests what to learn or build next, weekly review, quizzes
- Car: maintenance by miles or months (oil, tires, brakes, registration), shows due soon and overdue
- Later maybe: budget, habits, notes

## Constraints

- **Time:** full-time Agrobotics job, OMSCS starts Spring 2027. Build in small weekly pieces.
- **Money:** aim for $0 to $20 a month (free tiers plus a domain).
- **Privacy:** private data stays private by default. No Agrobotics code, data or screenshots without approval.
- **Learning:** I write and understand the code. AI explains, reviews and challenges.

## Assumptions (could be wrong)

- Recruiters look at projects and resume first, then "Now".
- I'll actually log papers and learning if it takes under a minute.
- One person (me) uses the private side, so it doesn't need team features.

## Open questions

- [ ] What creative work do I want to show (art, photos, design, music)?
- [ ] Do I have an older portfolio to reuse content from?
- [ ] Do I want my calendar inside the hub only, or synced with Google Calendar?
- [ ] Car: make, model, current mileage, last service dates?
- [x] Domain name: sergiozavala.tech (from CV)
- [ ] Which 2 or 3 projects are ready to show now?

## Concepts used in this doc

- **Problem statement:** the problem in plain words, before any solution.
- **Persona:** a specific type of user, so you design for someone real instead of "everyone".
- **Success measure:** a checkable sign that it works. Without one you can't tell when you're done.
- **Single source of truth:** each piece of data lives in one place (your private hub), and the public page reads from it instead of copying it.
- **Scope creep:** a project growing without end. The brainstorm is big on purpose; stage 2 is where we cut.
