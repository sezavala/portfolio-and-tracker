# Stage 3: Design

Status: done, 2026-10-10. Based on [02-requirements.md](02-requirements.md).

Design goes from cheapest to most expensive: **taste, then words, then sketches, then tools.** Each step is easy to change before the next one starts.

- [x] 3.1 Inspiration: sites I like (skipped the dislikes)
- [x] 3.2 Content: drafted from CV (a few open items)
- [x] 3.3 Wireframes: approved
- [x] 3.4 Decision record: Next.js (ADR 0001)

## 3.1 Inspiration

Look at each site for 2 minutes, on your laptop and on your phone. Write one specific reason, not "it looks nice". Good reasons name a thing: the font, how projects are laid out, how fast you understood who the person is, an animation that felt fun or annoying.

Starters if you need them (you don't have to like these):

- https://brittanychiang.com (classic engineer portfolio)
- https://leerob.com (minimal, writing-first)
- https://www.joshwcomeau.com (playful, lots of personality)
- https://karpathy.ai (researcher, almost no design)
- https://colah.github.io (research writing with great diagrams)

Also search "robotics engineer portfolio" and look at personal sites of researchers whose papers you read.

**Sites I like**

| Site | What I like, specifically | Steal it for |
| --- | --- | --- |
| http://inoryy.com/ | I like how simple it looks and that it is all in one page | steal the one page design, and for blog posts i want that similar design where it shows the most recent 3 logs i write for research papers. maybe i should only show my most recent project. |
| https://nikunjparmar.netlify.app/#experience | also a great one page example, i love the simplicity. this woyld be a good way to show my work experience, research experience, projects | this is one im trying to be like, but a bit different |
| https://dhruvah.github.io/index.html  | I like this design as well, specifically how it shows education and experience |  |
|  |  |  |
|  |  |  |

**Sites I don't like**

| Site | What doesn't work, specifically | Avoid in mine |
| --- | --- | --- |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |

**Patterns I noticed** (reviewed with Claude, 2026-10-09)

All three sites I picked share the same bones:

- **One page, one column, sections in a fixed order.** Header, then Experience / Research / Projects / Education, with a nav bar that jumps to each section. No separate pages needed to understand the person.
- **Content is the design.** Almost no decoration. Personality comes from real photos and short videos of robots working, not from colors or animation.
- **A headline that says what I do.** Nikunj lists focus areas under his name ("Autonomous Mobile Robots · Navigation · Computer Vision"). Dhruvah uses a line with humor ("I build robots. Sometimes they work.").
- **Entries are scannable.** Role, org, dates on one line, then 2 or 3 bullets with numbers ("cut navigation delays 60%"), then media.
- **Something current.** inoryy puts recent posts first; Dhruvah has an "Ongoing" home-lab section. That's my Now section.

**What this means for my design**

- V1 is a **single page** with anchor navigation. Each project gets a card on the page; a longer write-up page is optional, linked from the card.
- Section order: Header, Now, Experience, Research/Projects, Education, Build log (latest 3), Contact.
- My "creative" side shows up as **one personal element**, like a headline with voice or real field-robot media, not a busy visual style. My picks are all minimal, so a loud design would fight my own taste.
- Show **2 or 3 projects**, most recent first, not just one. Recruiters look for range.
- Every experience bullet should have a number or a concrete result.

**Still to do:** add at least 2 sites I *don't* like. Knowing what to avoid sharpens the design as much as knowing what to copy.

## 3.2 Content

Drafted by Claude from my CV (2026-10-10). **Edit freely, this is my voice, not Claude's.** A CV is a complete record; a portfolio is a curated story. Everything below is chosen for one question: *what does a recruiter or researcher need to see in 30 seconds?*

### Header

- **Name:** Sergio Zavala
- **Headline:** Incoming Robotics and Perception student with a Software Engineering background
- **Focus areas:** Field robotics · Perception · Robot learning data
- **Location:** Soledad, CA · M.S. CS (Computational Perception & Robotics) at Georgia Tech, starting January 2027

### About

I work on the field side of robot learning at Agrobotics, where I lead the team that collects demonstration data for imitation learning on teleoperated robots. Before that I did research on large-scale genomics software at UC Santa Cruz and built ML systems for summarization and vision. I'm still exploring my research direction; right now I'm drawn to perception and robot learning for robots that work outdoors, from farm fields to planetary and ocean exploration. This fall I'm preparing for Georgia Tech's OMSCS in perception and robotics.

### Now

- **Building:** this website, in public (see the build log)
- **Learning:** pre-OMSCS prep for AI for Robotics (CS 7638)
- **Reading:** *(add 1 or 2 papers you're actually reading)*

### Experience

**Agrobotics** · Salinas, CA
*Data Operations Supervisor* · Jul 2026 to present (promoted from Data Collection Engineer, Apr to Jul 2026)

- Lead 12 engineers running five teleoperated robotic systems that collect demonstration data for imitation learning; promoted after three months.
- Define the episode-quality criteria that decide which trajectories enter training, across 100,000+ episodes and 1,200+ field shifts.
- Helped raise collection efficiency 3x and hourly throughput 4x within one month.
- Diagnose servo, stereo camera and Jetson Orin compute faults in the field to keep robots running.

**Computing Talent Initiative** · Remote
*Software Engineer* · Feb 2025 to present

- Build a Python/SQLAlchemy API and analytics endpoints that automate reporting across student cohorts.

**EBSCO / CodeDay** · Remote
*Machine Learning Engineer Intern* · Oct to Nov 2024

- Fine-tuned a Longformer encoder-decoder to summarize arXiv papers, reaching 2.8x the baseline ROUGE-1 score; built the inference endpoint and preprocessing.

**Oppia / CodeDay** · Remote
*Software Engineer Intern* · Jun to Aug 2024

- Shipped TypeScript validation logic and unit tests to an open-source learning platform serving 1M+ learners.

### Research

**UC Santa Cruz, NIH NHGRI GREAT Program** · Jun 2025 to May 2026
*Undergraduate Researcher* · Advisors: Prajna Hebbar, Benedict Paten

- Built a Python toolkit that projects gene annotations across pangenome graphs of 462 human assemblies.
- Benchmarked accuracy against existing methods over millions of records and mapped when projection fails.
- Presented at two national meetings; Outstanding Research Poster, CSUMB Summer Research Symposium 2025.

**CSU Monterey Bay, Capstone** · Apr to May 2026

- NLP pipeline turning open-ended course evaluations into sentiment, themes and summaries; compared models across CSUMB and UCLA data.

### Projects (cards, most relevant first)

| Project | One-line result | Tech | Media to find |
| --- | --- | --- | --- |
| CAPTCHA Robustness Analysis | Multi-output CNN that decodes distorted CAPTCHAs, 20%+ more accurate than baseline, with analysis of which distortions break it | TensorFlow, Keras, VGG16, OpenCV | Example images: input vs prediction |
| Pangenome Annotation Toolkit | Command-line tool projecting gene annotations through pangenome graphs of 462 assemblies | Python | Your research poster |
| Gen AI Feedback Tool | Cut feedback on student blog posts from weeks to about 10 minutes for 100+ students | Google Apps Script, LLM API | Before/after screenshot |
| Terrain classifier *(add when ready)* | | | |

The CAPTCHA project goes first because it's computer vision, the closest match to perception roles.

### Education

- **Georgia Institute of Technology**: M.S. Computer Science, Computational Perception & Robotics. Starting January 2027.
- **California State University, Monterey Bay**: B.S. Computer Science, Data Science concentration. Magna Cum Laude, GPA 3.82. May 2026.

### Recognition (one short list)

- NSF ExLENT CTCtoAI Student Fellowship, 2025 to 2026
- NIH NHGRI GREAT Scholar, 2024 to 2026
- Outstanding Research Poster, CSUMB Summer Research Symposium, 2025
- Teaching: Instructional Student Assistant for Data Structures and Computer Architecture, 2025 to 2026

### Contact

szaval314@gmail.com · github.com/sezavala · linkedin.com/in/sergiozavala1 · Resume (PDF)

### What I cut from the CV, and why

| Cut | Why |
| --- | --- |
| Leadership, mentee program, ambassador role, service | Good for a CV, but they don't help a robotics recruiter decide in 30 seconds. Keep them in the resume PDF. |
| Full skills list | Shown instead as tech tags on each card, which proves the skill in context. |
| Each poster venue listed separately | Folded into one research bullet. |
| Scholarship (JFW Cares), Dean's List every year | The degree line already says Magna Cum Laude. |

### Check before publishing

- [ ] **Agrobotics numbers** (12 engineers, 100,000+ episodes, 3x and 4x): they're on your CV already, but confirm with your manager that they're fine on a public website.
- [ ] Pick a headline.
- [ ] Add what you're reading to Now.
- [ ] Find one image or video per project.

## 3.3 Wireframes

A wireframe is a boxes-and-labels sketch: **where things go and how big they are**, with no colors, fonts or images. It's the cheapest point to move a section around. Changing a box here takes seconds; changing it after it's built takes an afternoon.

### Desktop (about 1200 px wide)

```
+--------------------------------------------------------------------+
| Sergio Zavala          About  Now  Experience  Projects  Contact   |  <- sticky nav, jumps to sections
+--------------------------------------------------------------------+
|                                                                    |
|  SERGIO ZAVALA                                  +---------------+  |
|  [Headline, one line]                           |  photo of me  |  |  <- "above the fold":
|  Field robotics · Perception · Robot learning   |               |  |     visible without scrolling
|  Soledad, CA · Georgia Tech OMSCS, Jan 2027     |               |  |
|  [Resume]  [GitHub]  [LinkedIn]  [Email]        +---------------+  |
|                                                                    |
+--------------------------------------------------------------------+
|  ABOUT                                                             |
|  3 to 4 sentences                                                  |
+--------------------------------------------------------------------+
|  NOW                                   last updated: Oct 2026      |
|  +----------------+  +----------------+  +----------------+        |
|  | Building       |  | Learning       |  | Reading        |        |
|  | - item         |  | - item         |  | - paper        |        |
|  +----------------+  +----------------+  +----------------+        |
+--------------------------------------------------------------------+
|  EXPERIENCE                                                        |
|  Agrobotics                                   Jul 2026 - Present   |
|  Data Operations Supervisor                                        |
|  - bullet with a number                                            |
|  - bullet with a number                                            |
|  ...                                                               |
|  Computing Talent Initiative / EBSCO / Oppia (same pattern)        |
+--------------------------------------------------------------------+
|  RESEARCH                                                          |
|  UC Santa Cruz (same pattern as experience)                        |
+--------------------------------------------------------------------+
|  PROJECTS                                                          |
|  +--------------------+ +--------------------+ +------------------+ |
|  | [image]            | | [image]            | | [image]          | |
|  | CAPTCHA Robustness | | Pangenome Toolkit  | | Gen AI Feedback  | |
|  | one-line result    | | one-line result    | | one-line result  | |
|  | tags: TF  OpenCV   | | tags: Python       | | tags: Apps Script| |
|  | [Code] [Write-up]  | | [Code] [Poster]    | | [Write-up]       | |
|  +--------------------+ +--------------------+ +------------------+ |
+--------------------------------------------------------------------+
|  EDUCATION                                                         |
|  Georgia Tech, M.S. CS (CP&R)                     Starting Jan 2027 |
|  CSU Monterey Bay, B.S. CS, Magna Cum Laude                2026    |
+--------------------------------------------------------------------+
|  BUILD LOG (should-have)                                           |
|  - Latest post title                                    date       |
|  - Post title                                           date       |
|  - Post title                                           date       |
+--------------------------------------------------------------------+
|  CONTACT                                                           |
|  One line + email, GitHub, LinkedIn                                |
|  footer: (c) 2026 · built by me · source on GitHub                 |
+--------------------------------------------------------------------+
```

### Phone (about 375 px wide)

```
+-----------------------+
| Sergio Zavala    [=]  |  <- menu button opens nav
+-----------------------+
| [photo of me]         |
| SERGIO ZAVALA         |
| [Headline]            |
| focus areas           |
| [Resume] [Email]      |
| [GitHub] [LinkedIn]   |
+-----------------------+
| ABOUT                 |
+-----------------------+
| NOW                   |
| Building ...          |  <- 3 boxes stack vertically
| Learning ...          |
| Reading ...           |
+-----------------------+
| EXPERIENCE            |
| (dates go under the   |
|  role, not beside it) |
+-----------------------+
| PROJECTS              |
| [card 1]              |  <- cards stack, one per row
| [card 2]              |
| [card 3]              |
+-----------------------+
| EDUCATION · LOG ·     |
| CONTACT               |
+-----------------------+
```

### Why this layout

- **Order follows the 30-second scan:** who you are, what you're doing now, what you've done, proof (projects), then details.
- **Resume button is above the fold** because recruiters want it first.
- **Now sits high** because it's the part of the site that changes, and it's what makes researchers come back.
- **Projects are cards**, so each one can be scanned in 3 seconds and opened for more.
- **One column, lots of space**, matching the sites you liked.

### Questions for you

- [x] Hero image: **a photo of me** (decided 2026-10-10)
- [x] Research: **its own section**, separate from Experience
- [x] Order: approved as sketched

### Concepts used here

- **Above the fold:** what's visible before scrolling. Put the most important things there.
- **Visual hierarchy:** size and position tell the reader what matters most. The headline is biggest; dates are small.
- **Responsive design:** the same page rearranges itself for different screen widths. Side-by-side boxes on desktop stack on a phone.
- **Breakpoint:** the screen width where the layout switches (often around 768 px).

## 3.4 Decision records

- [ADR 0001: Framework](adr/0001-framework.md), accepted: Next.js
