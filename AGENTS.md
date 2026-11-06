# AGENTS.md — Portfolio Project Guidelines

This repository contains the portfolio website of **Andres Pedroza (Gameplay & Systems Programmer)**, built with **Astro 7**, static HTML/CSS/JS, and synchronized to the repository root for GitHub Pages deployment.

## 1. Architecture & Build Workflow

- **Source of truth**: Edit components in `src/components/`, layouts in `src/layouts/`, pages in `src/pages/`, and runtime assets in `public/assets/` (and `assets/`).
- **Build & Sync Command**: Always run `npm run build` after modifying Astro components, styles, or scripts.
  - `npm run build` executes `astro build && node scripts/sync-root.mjs`, which compiles `dist/` and copies `index.html` and `assets/` to the repository root.
- **Self-hosted Fonts**: `archivo-latin.woff2` and `ibm-plex-mono-*.woff2` live in `public/assets/fonts/` and are preloaded in `BaseLayout.astro`.

## 2. Visual Direction & Active Skills

When modifying UI, layout, or interactions, adhere to the installed skills:
1. **`frontend-design` (`~/.agents/skills/frontend-design/SKILL.md`)**:
   - **Aesthetic References**:
     - [trentpolack.com](https://trentpolack.com/): Bold display typography, obsidian-and-signal-orange contrast (`#08080b` + `#ff4d15`), angular chamfers (`clip-path`), and an authentic, direct game developer voice.
     - [remedygames.com](https://www.remedygames.com/): Moody AAA dark stage, panoramic **Spotlight Game Carousel** with next-slide peek, and modular engine/architecture showcase blocks (*Northlight* style).
   - **Avoid Generic AI Tells**:
     - Do not use rounded SaaS card grids (`border-radius: 24px`) or soft grey shadows.
     - Do not italicize or color a single word in every heading.
     - Use numbered markers (`01`–`06`) only when content is an actual sequence (such as the Spotlight Carousel slides).
2. **`web-design-guidelines` (`~/.agents/skills/web-design-guidelines/SKILL.md`)**:
   - Keep `color-scheme: dark` on `<html>` and matching `<meta name="theme-color" content="#08080b">`.
   - Maintain full keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`), `aria-label` on icon buttons, and `aria-live="polite"` status updates on the projects carousel.
   - Never use `transition: all`; animate explicit compositor-friendly properties (`transform`, `opacity`, `border-color`, `background-color`) and respect `@media (prefers-reduced-motion: reduce)`.
   - Wrap technical identifiers (`C++`, `C#`, `GDScript`, `HLSL`, `Unreal Engine 5`, `Unity`, `Godot 4`) in `translate="no"`.

   ## 3. Always

   When starting a new feature always read the MEMORY.md before and update it after you completed the new feature.
