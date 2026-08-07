# Techrise Visionaries Society — Website

Official site for the Techrise Visionaries technical club, School of
Engineering and Technology, Noida International University.

## Design system
- **Palette**: deep space-navy base (#0A0E17), violet (#7C5CFC) and cyan
  (#22D3EE) glow accents, amber (#FFB84D) for CTAs.
- **Type**: Space Grotesk (headlines), Inter (body), JetBrains Mono
  (eyebrow labels / tags — used like code comments).
- **Signature motif**: glowing circuit-trace dividers with pulsing nodes
  between sections, plus a dot-grid backdrop instead of photo backgrounds.

## Structure
- `index.html`, `about.html`, `vision.html`, `member.html`, `contact.html`,
  `event.html`, `glimpse.html` / `glimpse1.html` / `glimpse3.html` — pages
- `common.css` — shared design system (nav, buttons, footer, dividers,
  responsive breakpoints)
- `style.css`, `member.css`, `glimpse.css`, `events.css` — page-specific
  styles, each `@import`s `common.css`
- `nav.js` — shared mobile-menu / dropdown / back-to-top / contact-form script
- `images/` — image assets (member photos fall back to the club logo via
  `onerror` if a file is missing — the original image files weren't part
  of this handoff)

## Notes for GitHub Pages
Static site — push to a repo and enable Pages on the `main` branch.
No build step required.
