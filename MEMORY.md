# MEMORY.md — Project Context & Design Decisions

## Owner Profile (Synced with `public/Andres Pedroza CV EN.pdf`)
- **Name**: Andres Pedroza
- **Role**: Game Developer (B.Sc. Game Design student specializing in programming at Media Design Hochschule Düsseldorf, 2024–2028)
- **Location & Origin**: Based in Düsseldorf, Germany · Originally from Caracas, Venezuela (Abitur at Colegio Humboldt de Caracas, 2022–2024)
- **Languages**: Spanish (Native), German (C2), English (C1)
- **Contact**: `andresepedrozarpraxis@gmail.com` · `+49 176 60869856` · LinkedIn (`linkedin.com/in/andres-pedroza-`) · GitHub (`github.com/AndresPedroza-Games`)
- **CV PDF**: `public/Andres Pedroza CV EN.pdf` (synced to root by `scripts/sync-root.mjs` and linked via `./Andres%20Pedroza%20CV%20EN.pdf`)
- **Core Stack**: `C#`, `HLSL`, `Unity (3D & 2D)`, `Unity ML-Agents`, `Blender`, `.NET`, `Git & GitHub` (pure game development stack, no web dev items shown on the site).
- **Projects Catalog (`src/data/projects.ts` & `public/assets/Projects/`)**:
  1. **Vanishing Twin** (`Unity · C#`, Team Klinikum): `Vanishing Twin Hero.mov` (Hero background video), `Vanishing Twin Gameplay.mp4` (compressed H.264), `Vanishing Twin Main Bild.png`, `Vanishing Twin Credits.png`.
  2. **Sundered Sky** (`Unity · C#`, Task Force 6): `Sundered Sky Gameplay.mov`, `Sundered Sky Main Bild.png`, `Sundered Sky Credits.png`.
  3. **Game AI — Striker Agent** (`Unity · C# · ML-Agents`): `Game AI main build.png`, `Game Ki Gameplay.mov`.
  4. **Tactical Tetris / Tetris Remastered** (`Unity · C#`): `Screenshot 2026-11-17 133537.png`, `Screenshot 2026-11-17 133445.png`, `Tetris Gameplay.mov`.

## Visual Direction — Apple Minimalist Dark (Pure Black, Design 1 + Design 2 Layout, 2026-12-27)
- **Color Palette**: Pure black canvas (`#000000`), Titanium Dark surfaces (`#111114`), elevated panels (`#19191f`), Apple Off-White typography (`#f5f5f7`), brushed aluminum muted text (`#86868b`), hairline borders (`rgba(255,255,255,0.09)`), and Apple Pro blue (`#2997ff` / `#54adff`). Custom browser scrollbar styled with pure black track and `#2997ff` thumb.
- **Minimalist Headings**: Large slogan headlines removed from section headers across the site—sections open directly with crisp uppercase mono labels (`SELECTED WORK`, `FEATURED GAMEPLAY`, `CAREER & STUDY ROADMAP`).
- **Pages & Routing (`build.format: 'file'` synced to root)**:
  - **Navigation (`SiteHeader.astro` & `SiteFooter.astro`)**: Displays exclusively `Home` (`./index.html`), `Projects` (`./projects.html`), and `Profile` (`./about.html`), plus the `Available for roles` pill CTA in the header. Header transitions from clear-over-hero to dark frosted glass (`rgba(0,0,0,0.82)`) after scrolling past the hero.
  1. **Landing Page (`src/pages/index.astro` → `index.html`)**:
     - **Hero (`#home`)**: Full-viewport scrollytelling stage playing `./assets/Projects/Vanishing Twin/Vanishing Twin Hero.mov` with `ANDRES PEDROZA` / `GAME DEVELOPER`, fading smoothly into pure black (`#000000`) on scroll.
     - **Projects Spotlight Carousel (`#projects`)**: Design 1 panoramic carousel with `#111114` rounded cards, next-slide peek, and pill tabs.
     - **Gameplay Showcase (`#gameplay`)**: Design 1 rounded 16:9 video player with pill clip selectors for all 4 Unity C# games.
     - **Skills (`#skills`)**: Design 2 horizontal technical spec strip delimited by hairline dividers (`LANGUAGES`: `C# · HLSL`, `ENGINES & 3D`: `Unity · Blender`, `FRAMEWORKS & TOOLS`: `.NET · ML-Agents · Git`).
     - **Footer Profile Card (`#contact`)**: Design 2 rounded card (`#111114`) with portrait left + Düsseldorf B.Sc. Game Design info, trilingual summary, email, phone, `Download CV (PDF)` and `Career Roadmap` pill buttons, plus GitHub & LinkedIn links.
  2. **Projects Gallery Subpage (`src/pages/projects.astro` → `projects.html`)**: Full-width 1-column dark-theme Unity C# project showcase cards (`1.18fr 1fr` header with full uncropped main build image + side-by-side gameplay video & full uncropped secondary/credits image below using `object-fit: contain`).
  3. **Profile Subpage (`src/pages/about.astro` → `about.html`)**: Dark-theme Developer Dossier, portrait, Languages/Award/Interests cards, and Interactive Career & Study Roadmap (`2022` → `2022–2024` → `2024–2025` → `2025–2028`).
- **Typography**: Self-hosted `Archivo` (variable display/sans) and `IBM Plex Mono`.
