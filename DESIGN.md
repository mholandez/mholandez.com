# Design System

**mholandez.com** is a one-page, casual CV styled after
[thebestmotherfucking.website](https://thebestmotherfucking.website/)
([source](https://github.com/denysvitali/thebestmotherfuckingwebsite), WTFPL).
It uses mostly browser defaults with a few fixes: one readable column, a friendly
sans serif, text slightly lighter than black, real link colors, and reader
controls for contrast and light/dark. There are no cards, hero, gradients,
shadows or decorative animation. A screenshot is at `docs/screenshots/homepage.png`.

## Stack and content

- Plain static files in `public/`, with no framework, build step, package manager
  or dependencies. GitHub Pages serves the folder as-is
  (`.github/workflows/pages.yml`).
  - `index.html` holds all markup and copy.
  - `main.css` holds all styles.
  - `main.js` holds the display toggles and the now-playing player.
- Open Sans (latin subset, from Fontsource) is self-hosted as WOFF2 in
  `public/fonts/`, declared with `@font-face` in `main.css`, and licensed
  under the SIL Open Font License (`public/fonts/OPEN-SANS-LICENSE.txt`). The
  fallback stack is `Arial, sans-serif`.
- `/` is the only page. `404.html` is a bare "Nothing here" page that uses the
  same stylesheet.

## Color

Tokens are custom properties on `:root` in `main.css`. There are four palettes:
light and dark, each at normal or high contrast. The values come from the
reference site.

| Token | Light | Light + contrast | Dark | Dark + contrast | Use |
| --- | --- | --- | --- | --- | --- |
| `--bg` | `#ffffff` | — | `#000000` | — | Page background, player/bubble fill |
| `--text` | `#454545` | `#050505` | `#d9d9d9` | `#ffffff` | Body text, headings, focus rings |
| `--link` | `#0077aa` | `#0033ff` | `#00a2e7` | `#44c7ff` | Links |
| `--visited` | `#941352` | `#7d013e` | `#ca1a70` | `#e9579e` | Visited links |
| `--muted` | `#666666` | `#262626` | `#b8b8b8` | `#e5e5e5` | Entry dates, player artist + EQ bars |
| `--rule` | `#e0e0e0` | — | `#333333` | — | Section-heading underlines, player and bubble borders |

(— means the value is unchanged from the column to its left.) The toggle chips
use their own `--toggle-*` tokens. In light mode, "Add more contrast" is black
on `#f0f0f0` and "Inverted mode" is white on black. In dark mode, both are
white on black.

### Scheme selection

- The dark palette follows `prefers-color-scheme: dark`.
- `html[data-inverted]` flips the scheme, giving dark on a light system and light on a dark one.
  `html[data-contrast]` switches whichever scheme is showing to its high-contrast palette.
- The dark values appear twice in `main.css`, once for each media condition.
  Keep both blocks in sync.

## Typography and layout

- Open Sans at 16px, line-height `1.4`, with `hyphens: auto`. Headings use the browser's
  default sizes except for `h2` (below). Bold is `<b>` and italic is `<i>`, as on the reference site.
- The `body` is the column: `max-width: 800px`, `margin: 2em auto`, and
  `padding: 1em`. Extra bottom padding (`6em`) keeps text clear of the corner
  player.
- The homepage reads like a casual CV:
  - The `h1` holds the full name, with no tagline under it.
  - The sections are School, Work, Projects and Contact, in that order.
  - `h2` section headings are 1.2em with a 1px `--rule` underline.
  - Entry lists (`main ul`) have no bullets and no indent, with `0.4em` between
    items.
  - School and Work entries are plain text written `Place, role` (not bold),
    followed by an `<i>` with dates as `MM/YYYY - MM/YYYY` (or `- Present`).
    That trailing `<i>` floats right in `--muted` like a date column.
  - Projects opens with a line linking to the GitHub profile. Each project
    after it is `<b><a>Name</a></b> — description`.
  - Contact is a `<nav>` holding a bullet-free list of the spelled-out email address and
    the LinkedIn URL.

## Components

### Display toggles

- Two small underlined `<button>`s, 0.8em, with `2px 5px` padding and a 2px radius.
  "Add more contrast" sits at `top: 10px` and "Inverted mode" at `top: 34px`,
  both `right: 10px`. They're `position: fixed`, switching to `absolute` below `1080px`
  so they scroll away.
- Labels flip to "Remove additional contrast" and "Normal mode" when on.
- State lives in boolean attributes on `<html>` and in `localStorage`, under the
  keys `contrast` and `inverted` with `"true"`/`"false"` values, the same as the reference site.
- A small inline script in `<head>` restores both attributes and adds the `js`
  class before first paint. `main.js` wires the buttons up.

### Now playing

- Fixed bottom-left mini player with:
  - album art with a mute overlay,
  - the title and artist,
  - a four-bar EQ that animates while unmuted.
- Clicking the art or the text toggles mute and opens a speech bubble
  ("Yes, I'm a K-pop fan.") that rises from the card. Click outside it or press
  Escape to close it.
- Playback starts muted because of browser autoplay rules, then unmutes at
  volume 22. Audio streams from a hidden YouTube IFrame API player
  (`rvduT4ZasWI`), loaded by `main.js`. The cover is `public/covers/the-chase.jpg`.
- It inherits Open Sans and uses `--bg`, `--text`, `--muted`, and `--rule`, so it
  follows every scheme and contrast mode.

### Without JavaScript

The toggles and the player need JS, so `html:not(.js)` hides them. The page
still follows the system light/dark scheme.

## Interaction, motion and accessibility

- Links keep the browser underline, show visited colors, and have no hover
  effects. Profile links (GitHub, LinkedIn) open in a new tab; others open in
  the same tab.
- Links and buttons get a visible `2px solid var(--text)` focus outline with a
  `3px` offset.
- Nothing animates on page load. The only motion is the player's bubble rise
  and EQ bars, and `prefers-reduced-motion: reduce` turns both off.

## Assets and metadata

- Favicons and app icons in `public/` are monochrome.
- `<meta name="theme-color">` is `#ffffff` in light mode and `#000000` in dark mode. The web
  manifest uses `#ffffff`.
- `public/og.png` (1200×630) is a static image: white background, the name in
  Open Sans Bold `#454545`, and "Systems Design Engineering @ UWaterloo" with
  "UWaterloo" underlined in `#0077aa`. Re-export it by hand if the name or
  subtitle changes.
- Open Graph, Twitter card, canonical and Person JSON-LD tags are hand-written
  in `index.html`'s `<head>`. `robots.txt` and `sitemap.xml` are static files; the sitemap lists only `/`.

## Editing rules

1. Keep the CV in `index.html` short and casual: `h2` sections of one-line
   `<li>Place, role <i>MM/YYYY - MM/YYYY</i></li>` entries.
2. Prefer browser defaults over new styles; add CSS only to fix something.
3. Use only the existing tokens and Open Sans. Every new color needs a value in
   all four palettes.
4. No build step, framework or package manager. If something needs one,
   reconsider it.
5. Update this file whenever color, type, layout, components, motion, or brand
   assets change.
