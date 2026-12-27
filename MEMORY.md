# MEMORY.md — Project Context & Design Decisions

## Owner Profile (Synced with `public/Andres Pedroza CV EN.pdf`)
- **Name**: Andres Pedroza
- **Role**: Game Developer (B.Sc. Game Design student specializing in programming at Media Design Hochschule Düsseldorf, 2024–2028)
- **Location & Origin**: Based in Düsseldorf, Germany · Originally from Caracas, Venezuela (Abitur at Colegio Humboldt de Caracas, 2022–2024)
- **Languages**: Spanish (Native), German (C2), English (C1)
- **Contact**: `andresepedrozarpraxis@gmail.com` · `+49 176 60869856` · LinkedIn (`linkedin.com/in/andres-pedroza-`) · GitHub (`github.com/AndresPedroza-Games`)
- **CV PDF**: `public/Andres Pedroza CV EN.pdf` (synced to root by `scripts/sync-root.mjs` and linked via `./Andres%20Pedroza%20CV%20EN.pdf`)
- **Core Stack**: `C#`, `HTML / CSS`, `HLSL`, `Unity (3D & 2D)`, `Unity ML-Agents`, `Blender`, `Astro`, `Tailwind CSS`, `.NET`, `Git & GitHub`.
- **Projects Catalog (`src/data/projects.ts` & `public/assets/Projects/`)**:
  1. **Vanishing Twin** (`Unity · C#`, Team Klinikum): `Vanishing Twin Hero.mov` (Hero background video), `Vanishing Twin Gameplay.mp4` (compressed H.264), `Vanishing Twin Main Bild.png`, `Vanishing Twin Credits.png`.
  2. **Sundered Sky** (`Unity · C#`, Task Force 6): `Sundered Sky Gameplay.mov`, `Sundered Sky Main Bild.png`, `Sundered Sky Credits.png`.
  3. **Game AI — Striker Agent** (`Unity · C# · ML-Agents`): `Game AI main build.png`, `Game Ki Gameplay.mov`.
  4. **Tactical Tetris / Tetris Remastered** (`Unity · C#`): `Screenshot 2026-11-17 133537.png`, `Screenshot 2026-11-17 133445.png`, `Tetris Gameplay.mov`.

## Visual Direction — Apple Minimalist Light (Hybrid Design 1 + Design 2, 2026-12-27)
- **Color Palette**: Pure white canvas (`#ffffff`), Apple Alabaster surfaces (`#f5f5f7`), deep ink typography (`#1d1d1f`), muted slate (`#6e6e73`), hairline borders (`rgba(29,29,31,0.09)`), and Apple action blue (`#0071e3` / `#0077ed`). Custom browser scrollbar styled with alabaster track and `#0071e3` thumb.
- **Minimalist Headings**: Large slogan headlines removed from section headers across the site—sections open directly with crisp uppercase mono labels (`SELECTED WORK`, `FEATURED GAMEPLAY`, `CAREER & STUDY ROADMAP`).
- **Pages & Routing (`build.format: 'file'` synced to root)**:
  - **Navigation (`SiteHeader.astro` & `SiteFooter.astro`)**: Displays exclusively `Home` (`./index.html`), `Projects` (`./projects.html`), and `Profile` (`./about.html`), plus the `Available for roles` pill CTA in the header. Header transitions from clear-over-hero to white frosted glass (`rgba(255,255,255,0.86)`) after scrolling past the hero.
  1. **Landing Page (`src/pages/index.astro` → `index.html`)**:
     - **Hero (`#home`)**: Full-viewport scrollytelling stage playing `./assets/Projects/Vanishing Twin/Vanishing Twin Hero.mov` with `ANDRES PEDROZA` / `GAME DEVELOPER`, fading smoothly into pure white (`#ffffff`) on scroll.
     - **Projects Spotlight Carousel (`#projects`)**: Design 1 panoramic carousel adapted to `#f5f5f7` rounded cards with next-slide peek and pill tabs.
     - **Gameplay Showcase (`#gameplay`)**: Design 1 rounded 16:9 video player with pill clip selectors for all 4 Unity C# games.
     - **Skills (`#skills`)**: Design 2 horizontal technical spec strip delimited by hairline dividers (`LANGUAGES`, `ENGINES & 3D`, `FRAMEWORKS`).
     - **Footer Profile Card (`#contact`)**: Design 2 rounded alabaster card (`#f5f5f7`) with portrait left + Düsseldorf B.Sc. Game Design info, trilingual summary, email, phone, `Download CV (PDF)` and `Career Roadmap` pill buttons, plus GitHub & LinkedIn links (replaces the duplicate `About` block on the landing page).
  2. **Projects Gallery Subpage (`src/pages/projects.astro` → `projects.html`)**: Light-theme 2-column filterable Unity C# build gallery with embedded gameplay videos and screenshots.
  3. **Profile Subpage (`src/pages/about.astro` → `about.html`)**: Light-theme Developer Dossier, portrait, Languages/Award/Interests cards, and Interactive Career & Study Roadmap (`2022` → `2022–2024` → `2024–2025` → `2025–2028`).
- **Typography**: Self-hosted `Archivo` (variable display/sans) and `IBM Plex Mono`.
