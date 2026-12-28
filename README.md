# Crimson Compass

Corey King’s portfolio and journal. The site uses Astro 5 and MDX. Space Grotesk and DM Sans are served locally, with Source Serif 4 for journal excerpts and Caveat for game annotations. The moon button switches to night and saves the choice in the visitor’s browser.

## Local preview

Run these commands from the folder containing this README.

```sh
npm ci
npm run dev
```

Astro prints the local address in the terminal. Use `npm run build` to generate the static site in `dist/` and `npm run preview` to inspect the production build.

## Editing the site

- `src/components/ProjectCards.astro` frames the artwork on the right side of `public/heist/title-screen.webp`. The default link preview is `public/img/og-default.jpg`.
- `src/pages/index.astro` orders the home page sections. Skills come first, followed by projects, the biography and the latest published journal entry.
- `src/layouts/Base.astro` contains the navigation, contact links, social preview metadata, and footer.
- `src/styles/global.css` defines both palettes and the shared typography.
- `src/data/projects.ts` holds the project descriptions. The first three appear on the home page. `src/components/CaseStudy.astro` displays the situation, task, action and result for each project.
- `src/pages/projects/[slug].astro` generates the project pages. `Gallery.astro` displays four AI Studio mockups from `public/img/studio/` with fictional projects, agents, and tasks. The gallery captions live in `studioShots` in `src/data/projects.ts`.
- The King Travel Design case study uses three recreated interface views in `public/img/work-desk/` and captions in `deskShots`. The trips and travelers are fictional. The external link opens the agency’s public website. Keep the private app, source screenshots and any client records outside the repository. `src/components/DeskOverview.astro` gives a high-level view of how the desk works. `DeskEngineering.astro` covers the stack, one simplified request and the main decisions. This repository is public, so keep prompts, the data model and supplier rules out of it.
- `src/components/LostTemple.astro` presents the Mage Hand clip, a room with three selectable clues, the lighting clip and an optional walkthrough. The images, two silent clips and illustrated PDFs are in `public/heist/`. The captioned walkthrough is in `public/media/`, with chapters in `src/components/Walkthrough.astro`.
- `src/components/Skills.astro` contains the three skill examples at the top of the homepage. `SkillGrid.astro` lists the tools by category, with keyboard-accessible tabs. `Career.astro` holds experience, education and training links.
- `public/Corey_King_Resume.pdf` is the general résumé with the Software Engineer IV title. When replacing it, render the pages to `public/img/resume-1.webp` and `resume-2.webp` for the desktop preview. Update the page count in `src/components/ResumeModal.astro` if the length changes. Mobile links open the PDF directly.

## Journal

Add Markdown or MDX files to `src/content/blog/`. See `src/content.config.ts` for available fields.

```yaml
---
title: A new entry
description: A short summary for the journal.
date: 2026-12-28
tags: [AI]
cover: adoption
draft: true
---
```

The journal index, article routes, and home page exclude drafts. “Know how your AI finds its answers” remains a draft in this redesign.

## Hosting and history

The existing Cloudflare Workers static asset configuration serves `dist/` at thecrimsoncompass.com. The original export notes describe automatic deployment from GitHub’s main branch. Review changes locally before publishing.

The redesign preserves the 13 commits from the original export. The separate bundle from that export backs up the history through `09c7fb1`.
