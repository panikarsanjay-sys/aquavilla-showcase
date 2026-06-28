@AGENTS.md
# AquaVilla Project Rules

## Project
Aquatone AquaVilla — exotic fish store, Kolhapur. 64.9K Instagram followers.

## Tech Stack
Next.js 14 app router + TypeScript + Tailwind + GSAP ScrollTrigger + Lenis

## Design System
- Background: #000000 pure black only
- Primary text: #ffffff white
- Accent: #00b4a0 deep teal — use SPARINGLY on borders, hover states, key numbers only
- Secondary text: #888888 gray
- NO gradients, NO cyan, NO blue, NO two-tone headings
- Fonts: Bebas Neue (headings) + Space Grotesk (body) from Google Fonts

## Rules
- NO custom cursor
- NO preloader
- NO grain overlay
- NO background watermark text
- NO horizontal pin scroll — use vertical layout only
- NO looping GSAP animations — only scroll triggered
- Logo appears in navbar ONLY
- Hero video overlay max 50% opacity
- All animations: scroll triggered, not looping

## Assets
- Logo: /assets/logo.jpg
- Hero video: /assets/hero.mp4
- Fish: /assets/fish/fish1.png to fish12.png
- Reels: /assets/reels/

## Sections Order
1. Navbar
2. Hero — fullscreen video bg
3. Stats — 4 numbers
4. Species — fish grid
5. Reels — with modal + sound on click
6. CTA — WhatsApp
7. Footer
