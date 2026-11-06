# MEMORY.md — Project Context & Design Decisions

## Owner Profile
- **Name**: Andres Pedroza
- **Role**: Game Developer / Gameplay & Systems Programmer
- **Core Stack**: `C++`, `C#`, `GDScript`, `HLSL` across `Unreal Engine 5`, `Unity`, and `Godot 4`.
- **Frameworks & Tools**: `.NET`, `Unreal GAS`, `FMOD`, `Git / Perforce`.

## Page Structure & Design Evolution (2026-11-06)
- **Color Palette**: Obsidian dark stage (`#08080b`, `#0f1016`, `#151720`) paired with electric signal blue (`#3b82f6` / `#60a5fa`).
- **Section Order**: `Hero (#home) → Gameplay (#gameplay) → Projects Carousel (#projects) → Minimalist Skills (#skills) → Profile (#about) → Contact (#contact)`.
- **Hero Section (Apple / Tesla Scrollytelling)**:
  - Full-viewport sticky scrollytelling stage (`height: 225vh` with `.hero__sticky` at `100dvh`).
  - Displays exclusively a full-bleed background image/video (`public/assets/hero-showcase.svg`, easily swappable via `heroMedia` in `src/components/Hero.astro`) and the monumental centerpiece text: **`ANDRES PEDROZA`** + **`GAME DEVELOPER`**.
  - Scroll-driven GPU animation (`updateHeroScrollytelling` in `public/assets/main.js`) scales the media and smoothly fades both the text and the image completely to black (`opacity: 0`) before transitioning into the Gameplay section.
- **Gameplay Showcase Section (`src/components/Gameplay.astro`)**:
  - Positioned right before the Projects Carousel.
  - Features a 16:9 panoramic stage (`.gameplay-stage`) ready for any `.mp4`/`.webm` via `gameplayConfig.videoSrc` in `src/components/Gameplay.astro`, with a real-time animated gameplay preview of **Neon Drift** and accessible Play/Pause controls included by default.
- **Projects Section (`src/components/Projects.astro`)**:
  - Panoramic **Spotlight Carousel** (`#projects`) with direct slide selector tabs (`01 Neon Drift` through `06 Lumen`), Previous/Next controls, tabular counter (`01 / 06`), keyboard navigation, and pointer drag support.
- **Skills Section (`src/components/Skills.astro` — Minimalist Redesign)**:
  - Concise, minimalist 3-column layout without long text descriptions:
    1. **Programming Languages**: `C++`, `C#`, `GDScript`, `HLSL`
    2. **Game Engines**: `Unreal Engine 5`, `Unity`, `Godot 4`
    3. **Frameworks & Tools**: `.NET`, `Unreal GAS`, `FMOD`, `Git / Perforce`
- **Profile Section (`src/components/About.astro`)**:
  - **Left Column**: Developer Dossier card (`Request Resume / Talk` CTA) followed underneath by a framed developer portrait (`public/assets/profile-portrait.svg`, customizable via `profilePhotoSrc`).
  - **Right Column**: Editorial intro followed by a 4-stage vertical **Student Career Roadmap** (`studentRoadmap` array) replacing the old 3 principle tags.
- **Typography**: Self-hosted `Archivo` (variable display/sans) and `IBM Plex Mono` (technical telemetry and tags).
