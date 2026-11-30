# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers and technical interviewers evaluating Mohammed Hossam for backend/AI roles. They scan quickly on desktop or mobile and look for verifiable, concrete proof of work rather than narrative.

Secondary: competitive programmers, engineers, and students who look to the site for approachable technical depth (teaching sessions, arcade games, problem-solving history).

## Product Purpose

A one-page personal portfolio for Mohammed Hossam, a Backend & AI Software Engineer (CS graduate, Suez Canal University, class of 2026; based in Port Said, Egypt). The site exists to convert a recruiter's first impression into an interview invitation, and to serve as a credible, self-hosted professional home page at mohammedhossam.dev.

Success: a visitor leaves with enough verified evidence (GitLab merge requests, competitive programming record, projects, teaching work) to book an interview — and peers/students find the site worth re-visiting.

## Positioning

Evidence, not résumé: every major claim is paired with proof the visitor can inspect — a live GitLab MR feed, an in-browser arcade of real algorithms, quantified metrics (2,500+ problems solved, 37+ core MRs, 200+ students mentored), and a CV. A "high-contrast engineering" identity (spec-sheet labels, mono accents, terminal aesthetics) makes the engineering substance the visual argument itself. A neighboring portfolio could claim the same titles, but not ship the verifiable artifacts.

## Operating Context

- One-page app: hero, about, skills, journey timeline, projects, open-source (GitLab) feed, arcade hub, teaching playlist, contact.
- Recruiter scenario: cold visit, often on a phone, seconds of attention; scanning order matters.
- Content is data-driven from `src/data/*.ts` (projects, journey, opensource, arcade, teaching, achievements) — no CMS.
- `public/llms.txt` is an AI-readable canonical bio summarizing the site; keep it in sync when claims change.
- Resume at `/cv.pdf` is the fallback artifact when a visitor wants paper.
- Contact channels: email mohammedhossam343@gmail.com; GitHub/GitLab/LeetCode `mohammedhossam86`; LinkedIn `/in/mohammed-hossam-6705a1302/`.

## Capabilities and Constraints

- **Intended domain: mohammedhossam.dev.** Fallback metadataBase is the Vercel preview URL until the domain is live.
- **Factual integrity is binding.** All personal claims (37+ GitLab core MRs, 2,500+ problems solved, 4× ECPC appearances incl. 2025 national finals, 200+ students mentored, 15+ projects, ICPC ID 8UMT8IX522S6, Scale AI/Outlier RLHF code evaluator 2023–present, Discovery Academy teaching 2026–present) must never be fabricated, inflated, or implied. New claims require real evidence.
- **GitLab feed** (`/api/gitlab`) proxies merge requests via `GITLAB_ACCESS_TOKEN` and falls back to baked data in `src/data/opensource.ts` without a token. Never invent MRs or contributors.
- **Arcade hub contains unfinished work** (`src/data/arcade.ts` has TODOs/placeholders). Present arcade items honestly (live vs. planned/shipping).
- **Next.js App Router + React 19 + Tailwind CSS v4**, data-file driven content, dark/light theming via `<html>` class with localStorage persistence.
- Roles are factual: Backend Engineer; AI & RLHF Code Evaluator (Scale AI & Outlier, 2023–present); GitLab Core Contributor; competitive programmer (ECPC, ICPC ID 8UMT8IX522S6); STEM & Robotics Instructor (Discovery Academy, 2026–present).

## Brand Commitments

- Owner-identified portfolio of Mohammed Hossam; brand is typographic only ("M. Hossam" compact / "Mohammed Hossam" full). No logo image.
- Copy tone is technical, concise, credentialed: quantified claims, spec-sheet phrasing, status labels (live/shipped/planned) on projects. Keep new copy in this register.
- No marketing superlatives or invented proof (testimonials, client logos, benchmarks) — the only proof is the engineering artifacts and the verifiable credentials listed above.

## Evidence on Hand

- Live projects: MindMate (Alzheimer AI + IoT, live at web-mindmate.vercel.app), Online Shop (enterprise RBAC backend), High-Throughput URL Shortener, Blog platform & CMS; CodeSync (planned).
- Arcade: in-browser games including a Tom & Jerry AI pathfinding arena (BFS/Dijkstra/A*) and an xterm.js terminal game.
- Teaching: 4 YouTube sessions (Loops, Arrays, Strings, Prefix Sum).
- Achievements gallery: ECPC, graduation, 3rd place Champions Coach Code Challenge (photos in `public/images/`).
- CV at `/cv.pdf`; JSON-LD Person schema in the root layout for search/structured-data.
- Absent and must not be fabricated: testimonials, client names, hiring-pair logos, benchmarks, press mentions, salary or team-size claims.

## Product Principles

1. **Every claim ships with proof.** If a stat or role appears, its evidence (link, artifact, feed) is one action away.
2. **Credibility over polish.** Recruiters decide on evidence in seconds; the page earns trust before it earns delight.
3. **Engineering is the aesthetic.** The site's identity speaks in the language of the work: spec labels, mono accents, terminal and algorithm references, not generic decoration.
4. **Honest status.** Live, shipped, and planned are never blurred; unfinished work is labeled as such.
5. **Fast to scan, deep on demand.** The scanning recruiter sees the whole story in one pass; the curious visitor finds depth (arcade, MR feed, teaching) one click in.

## Accessibility & Inclusion

Accessibility care is already present and expected to be preserved: skip link, ARIA labeling, visible focus rings, contrast-annotated design tokens, reduced-motion support for signature effects. No product-specific additional requirement was established beyond this.
