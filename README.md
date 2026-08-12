# Screen Printing: History

A single-page site on the history of screen printing, from the Song dynasty to Warhol’s Factory. The layout follows the strict modular language of Wim Crouwel: a 12-column grid, Helvetica Neue, sharp corners, and one accent red.

Live locally at `http://localhost:5173` after `npm run dev`.

## What the site is

The page is a vertical essay, not a catalogue. It walks a visitor through three centuries of a technique that began as a mesh and a stencil and became the engine of Pop Art.

| Section | Anchor | What it does |
| --- | --- | --- |
| **Header** | `#top` | Sticky masthead. Site name on the left, uppercase navigation on the right. Below 768px the nav collapses to the word **MENU**. |
| **Hero** | — | Full viewport. Title, subtitle, and a red **Explore Timeline** button that smooth-scrolls to the first history entry. The background is a CSS halftone of dots on a grid, with print registration marks in the corners. |
| **Beginnings** | `#beginnings` | A timeline: **960 AD** (China), **1907** (Samuel Simon’s patent), **1960s** (Warhol and Pop). Desktop: a 2px rule down the centre, entries alternating left and right, joined by dashed lines. Mobile: a single column with the rule on the left. |
| **Technique** | `#technique` | Two cards. Left — *Working Principle*, four steps with large watermark numbers (stretch, stencil, print, cure). Right — *Materials*, a borderless table of screen, frame, squeegee, and ink. |
| **Artists** | `#artists` | Three profile cards: Andy Warhol, Sister Corita Kent, Robert Rauschenberg. Hover lifts the card 4px and turns the border red. |
| **Gallery** | `#gallery` | The same three plates in a staggered modular grid. |
| **Footer** | — | A 1px black rule, the line `© 2025 Screen Printing – Respect for the Grid`, and circular social marks (IG, X, FB). |

## Design system

The visual rules are the content as much as the text.

- **Grid:** 12 columns, `1rem` gutters, `5%` side margins. Every block sits on this grid.
- **Type:** Helvetica Neue / Helvetica / Arial. Headings are uppercase, weight 700, line-height 1.1. Body is weight 400, line-height 1.4. Sizes: H1 4rem, H2 2.5rem, H3 1.5rem, body 1rem.
- **Colour:** off-white `#F5F3EE`, ink `#1A1A1A`, a single red `#E63946` for links, buttons, years, and markers. Footer text and table rules use `#888`.
- **Shape:** `border-radius: 0` everywhere except the specified circular social marks. No shadows. No colour gradients. No serif.
- **Motion:** hovers are 200ms. `prefers-reduced-motion` turns transitions and the card lift off.

## Accessibility

- Text is written for WCAG AA contrast on the cream ground.
- Interactive elements use a 2px red `focus-visible` outline, offset 2px.
- Images load lazily and carry descriptive `alt` text.
- A skip link moves keyboard users to the timeline.
- The mobile menu is a real button with `aria-expanded` and closes on Escape.

## How it is built

React 18, TypeScript, Vite, and Tailwind CSS. No animation libraries and no extra grid systems.

```
src/
  components/
    LandingPage.tsx   assembles the page
    Header.tsx
    Hero.tsx
    Timeline.tsx
    Technique.tsx
    Artists.tsx
    Footer.tsx
  data/
    content.ts        imports and parses content.md
    parseContent.ts
    types.ts
```

`LandingPage` is the only exported page component. Tailwind is configured with custom colours `cream`, `ink`, and `accent-red`, and with `fontFamily.sans` set to Helvetica Neue.

## Content

All visitor-facing copy — titles, timeline entries, technique steps, materials, artist descriptions, footer line, and image paths — lives in [`content.md`](content.md). The app parses that file at build time. Edit the markdown, reload, and the page updates. Do not put new body copy in the components.

Artist plates are 300×300 gray placeholders in `public/artists/`.

## Run

```bash
npm install
npm run dev
```

The dev server binds to `0.0.0.0:5173`.

```bash
npm run build    # typecheck and production build
npm run preview  # serve the built site
```

Requires Node 18 or newer.
