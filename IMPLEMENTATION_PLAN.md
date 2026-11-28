# ATELIER KICKS — Visual & Technical Implementation Plan

## Vision & Aesthetic Direction
- **Concept**: Virtual luxury sneaker showroom gallery inspired by high-end architectural retail spaces and kinetic motion websites.
- **Palette**:
  - Obsidian studio backdrop (`#08080A`) and deep slate charcoal (`#101014`, `#16161C`).
  - Warm editorial ivory (`#F5F2EB`) and muted titanium (`#8F939B`).
  - Champagne brass / warm metallic accents (`#C9B38C`) for illuminated shelf hairlines, active telemetry, and precision borders.
- **Typography**:
  - Display: `Syne` (architectural, wide editorial presence).
  - Editorial Serif: `Cormorant Garamond` (luxury lookbook italics & callouts).
  - UI Sans: `Plus Jakarta Sans`.
  - Technical Spec Mono: `JetBrains Mono`.

## Architecture & Stages
1. **Stage 1 — Foundation**: Vite + React 18 + TypeScript + Tailwind CSS + Three.js (`@react-three/fiber`, `@react-three/drei`) + Framer Motion + GSAP + Lenis. Structured local dataset for 16 distinct sneakers across 8 brands (`Nike`, `Adidas`, `Jordan`, `Puma`, `New Balance`, `ASICS`, `Converse`, `Reebok`).
2. **Stage 2 — Hero Experience**: Full-viewport obsidian stage with overhead volumetric spotlight, central hero sneaker with real-time 3D/studio parallax, floating specification callouts, scroll-driven parallax, and smooth entrance choreography.
3. **Stage 3 — Luxury Wall Showroom**: Multi-tier illuminated horizontal/vertical display racks where shoes sit directly on backlit glass/brass shelves (not rectangular cards). Interactive brand & category filters, collection tabs (`Featured`, `Trending`, `New Arrivals`, `Limited Edition`), smooth rack scrolling, and hover elevation with realistic contact shadows and subtle `VIEW DETAILS` reveal.
4. **Stage 4 — Studio Product Detail & Genuine 360° 3D Viewer**: Full-screen studio overlay using React Three Fiber + Three.js with distinct multi-part 3D shoe silhouettes (`high-top`, `runner`, `court-low`, `retro-track`, `sculpted-knit`, `trail-tech`, `canvas-hi`, `chunky-990`), procedural leather/suede/mesh PBR materials, interactive mouse & mobile touch 360° orbit rotation, pinch/wheel/button zoom, camera angle presets (`3/4 Hero`, `Profile`, `Top Down`, `Heel`, `Outsole`), live colorway switching, and size selector.
5. **Stage 5 — Editorial Showcase Sections**: Featured Sneakers triptych, Trending Collection asymmetric grid, Explore by Brand showcase, New Arrivals horizontal strip, Limited Edition numbered vault, About the Collection manifesto, Frontend Atelier Dispatch (newsletter visual), and Luxury Footer.
6. **Stage 6 & 7 — Responsive Polish & Full Audit**: Desktop, tablet, and mobile touch verification, zero console errors, zero broken assets, and build verification.
