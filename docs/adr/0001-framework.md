# ADR 0001: Which framework to build the site with

- **Status:** Accepted, 2026-10-10
- **Date:** 2026-10-10

## What an ADR is

An Architecture Decision Record is a short note that captures one important decision: the context, the options, what was chosen and why. Six months from now, when you wonder "why did I pick this?", the answer is here. Senior engineers write these for any choice that's expensive to undo, and the framework is the most expensive choice in this project.

## Context

- V1 is a single public page with mostly static content (text, images, Markdown).
- V2 to V5 add login, a database, private pages, APIs and AI features (see [02-requirements.md](../02-requirements.md)).
- I'm learning web development, so I need to understand what I build. I already know Python, Java and some TypeScript (from Oppia).
- Budget: $0 to $20 a month. Domain: sergiozavala.tech.

## Options

| Option | What it is | Good for V1? | Good for V2 to V5? | Learning cost | Hiring value |
| --- | --- | --- | --- | --- | --- |
| **Plain HTML, CSS, JavaScript** | Files the browser reads directly, no framework | Great, simplest | Poor: login and database need a rewrite | Lowest; teaches fundamentals | Medium |
| **Astro** | Framework built for content sites; pages are mostly HTML, Markdown built in | Great | OK: can add server code, but app-like dashboards are less natural | Low to medium | Medium |
| **Next.js (React)** | Full-stack React framework: pages, server code and APIs in one project | Good, a bit more setup | Great: auth, database and APIs live in the same codebase | Medium to high (React, server vs client code) | High: most common web stack in job posts |
| **SvelteKit** | Full-stack framework with a simpler component language | Great | Great | Medium | Lower: smaller job market |

## Recommendation

**Next.js with TypeScript and Tailwind CSS, hosted on Vercel.**

- One codebase grows from the V1 page into the private hub without a rewrite.
- React and TypeScript are the most transferable web skills, and you've already seen TypeScript.
- Vercel deploys every push automatically and is free for personal sites.
- Cost of this choice: more concepts on day one. We'll handle that by building V1 with only the basics (pages, components, Markdown) and adding server features in V2.

**When I'd pick something else:** if you only ever wanted a portfolio, Astro or plain HTML would be simpler. If learning raw fundamentals mattered more than reusing the codebase, plain HTML first, then Next.js for V2.

## Decision

Build the site with **Next.js (App Router) + TypeScript + Tailwind CSS**, hosted on **Vercel**, at sergiozavala.tech.

## Consequences

- **Easier:** V2 to V5 (login, database, APIs, AI) are added to the same project; deploys happen on every push; tons of examples and docs.
- **Harder:** more to learn up front (React components, the difference between server and client code, the build step).
- **Learn first:** HTML/CSS basics, React components and props, TypeScript types, how Next.js turns folders into pages.
- **Keep it small in V1:** no database, no login, no client-side state beyond what a section needs. Content lives in Markdown and data files.
