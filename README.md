# mholandez.com

Personal site for Matthew Holandez: one static HTML page, a stylesheet, and a
little JavaScript. There's no framework, no build step, and no dependencies.

```
public/
  index.html    the whole site (copy + markup)
  main.css      styles
  main.js       contrast/inverted toggles + now-playing player
  404.html      not-found page
  fonts/        Open Sans (WOFF2) + license
  ...           favicons, manifest, og.png, robots.txt, sitemap.xml, cover art
```

To preview it locally, serve `public/`:

```bash
python3 -m http.server -d public 3000   # http://localhost:3000
```

Every push to `main` deploys `public/` to GitHub Pages through
`.github/workflows/pages.yml`.

The design system is documented in `DESIGN.md`, and a screenshot is at `docs/screenshots/homepage.png`.

## Design

The design follows [thebestmotherfucking.website](https://thebestmotherfucking.website/)
([source](https://github.com/denysvitali/thebestmotherfuckingwebsite), WTFPL).
That means one Open Sans column, `#454545` text, real link colors, system dark
mode, and "Add more contrast" / "Inverted mode" switches.

## Typography

The site is set in [Open Sans](https://github.com/googlefonts/opensans) by The Open Sans Project Authors, using the latin subset from [Fontsource](https://fontsource.org/fonts/open-sans). Open Sans is licensed under the SIL Open Font License 1.1 (`public/fonts/OPEN-SANS-LICENSE.txt`).
