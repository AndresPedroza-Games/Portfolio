# MEMORY.md — Project Context & Design Decisions

## Owner Profile (Synced with `public/Andres Pedroza CV EN.pdf`)
- **Name**: Andres Pedroza
- **Role**: Game Developer (B.Sc. Game Design student specializing in programming at Media Design Hochschule Düsseldorf, 2024–2028)
- **Location & Origin**: Based in Düsseldorf, Germany · Originally from Caracas, Venezuela (Abitur at Colegio Humboldt de Caracas, 2022–2024)
- **Languages**: Spanish (Native), German (C2), English (C1)
- **Contact**: `andresepedrozarpraxis@gmail.com` · `+49 176 60869856` · LinkedIn (`linkedin.com/in/andres-pedroza-`) · GitHub (`github.com/AndresPedroza-Games`)
- **CV PDF & Portrait**: `public/Andres Pedroza CV EN.pdf` (synced to root by `scripts/sync-root.mjs` and linked via `./Andres%20Pedroza%20CV%20EN.pdf`) and real portrait `public/assets/andres-pedroza.jpg` (used in `SiteFooter.astro`, `about.astro`, and `About.astro`).
- **Core Stack**: `C#`, `HLSL`, `Unity (3D & 2D)`, `Unity ML-Agents`, `Blender`, `.NET`, `Git & GitHub` (pure game development stack, no web dev items shown on the site).
- **Projects Catalog (`src/data/projects.ts` & `public/assets/Projects/`)**:
  1. **Vanishing Twin** (`Unity · C#`, Team Klinikum): `Vanishing Twin Hero.mov` (Hero background video), `Vanishing Twin Gameplay.mp4` (compressed H.264), `Vanishing Twin Main Bild.png`, `Vanishing Twin Credits.png`.
  2. **Sundered Sky** (`Unity · C#`, Task Force 6): `Sundered Sky Gameplay.mov`, `Sundered Sky Main Bild.png`, `Sundered Sky Credits.png`.
  3. **Game AI — Striker Agent** (`Unity · C# · ML-Agents`): `Game AI main build.png`, `Game Ki Gameplay.mov`.
  4. **Tactical Tetris / Tetris Remastered** (`Unity · C#`): `Screenshot 2026-11-17 133537.png`, `Screenshot 2026-11-17 133445.png`, `Tetris Gameplay.mov`.

## Visual Direction — Swiss Frameless × Architectural Studio Grid (Hybrid A + C, 2026-12-27)
- **Color Palette**: Pure black canvas (`#000000`) throughout with zero translucent/gray card fills, crisp `1px` architectural grid lines (`#26262a` / `#46464e`), Apple Off-White typography (`#f5f5f7`), muted slate (`#8a8a93`), and solid Apple Pro blue (`#2997ff` / `#54adff`) or solid white (`#f5f5f7`) high-contrast active state inversions. Zero rounded SaaS cards (`0px` sharp geometry everywhere, including flush portrait/media frames and a sharp `0px` browser scrollbar).
- **Minimalist Headings**: Large slogan headlines removed from section headers across the site—sections open directly with crisp uppercase mono labels (`SELECTED WORK`, `FEATURED GAMEPLAY`, `CAREER & STUDY ROADMAP`).
- **Pages & Routing (`build.format: 'file'` synced to root)**:
  - **Navigation (`SiteHeader.astro` & `SiteFooter.astro`)**: Displays exclusively `Home` (`./index.html`), `Projects` (`./projects.html`), and `Profile` (`./about.html`) inside a flush `1px` top grid bar (solid `#f5f5f7` active cell + solid `#2997ff` `Available for roles` cell). Header transitions from transparent-over-hero to solid `#000000` with `1px` bottom grid line after scrolling past the hero.
  1. **Landing Page (`src/pages/index.astro` → `index.html`)**:
     - **Hero (`#home`)**: Full-viewport scrollytelling stage playing `./assets/Projects/Vanishing Twin/Vanishing Twin Hero.mov` with `ANDRES PEDROZA` / `GAME DEVELOPER`, fading smoothly into pure black (`#000000`) on scroll.
     - **Projects Spotlight Carousel (`#projects`)**: Panoramic frameless grid carousel (`border-grid` on `#000000`, `0px` radius, joined `1px` tab bar with solid white active tab).
     - **Gameplay Showcase (`#gameplay`)**: Flush `16:9` architectural video player with joined `1px` clip selector bar for all 4 Unity C# games.
     - **Skills (`#skills`)**: Horizontal 3-column Swiss spec strip with `border-y` and `divide-x` (`LANGUAGES`: `C# · HLSL`, `ENGINES & 3D`: `Unity · Blender`, `FRAMEWORKS & TOOLS`: `.NET · ML-Agents · Git`).
     - **Footer Profile Block (`#contact`)**: Flush 2-column architectural grid block on `#000000` (`border border-grid`) with `0px` portrait left + Düsseldorf B.Sc. Game Design info, email, phone, solid blue `Download CV (PDF)` and bordered `Career Roadmap` buttons.
  2. **Projects Gallery Subpage (`src/pages/projects.astro` → `projects.html`)**: Full-width 1-column architectural project modules (`border border-grid` on `#000000`, `0px` radius) with uncropped `object-contain` main screenshot, gameplay video, and secondary/credits capture (centered when single).
  3. **Profile Subpage (`src/pages/about.astro` → `about.html`)**: Flush `0px` portrait + frameless `divide-y` spec list on the left; seamless shared-border `1px` grid on the right (`BACKGROUND`, `LANGUAGES`, `AWARD & RECOGNITION`, `HOBBIES & INTERESTS`); and joined 4-cell Interactive Career & Study Roadmap (`2022` → `2025–2028`) with solid blue `#2997ff` active stage inversion.
- **Styling Architecture (Tailwind CSS v4)**: Migrated from monolithic `public/assets/styles.css` (~1900 lines) to **Tailwind CSS v4** (`@tailwindcss/vite`, `inlineStylesheets: 'always'`). All layout and component styling uses utility classes directly in `.astro` components, while `src/styles/global.css` holds only global concerns (`@theme` color/font tokens, base defaults, custom scrollbar, `[data-reveal]` transitions, and `prefers-reduced-motion`). Self-hosted `@font-face` (`Archivo` + `IBM Plex Mono`) is declared with relative `./assets/fonts/` paths in `BaseLayout.astro` for GitHub Pages subpath compatibility.
