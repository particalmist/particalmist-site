# Particalmist site

Marketing site for Particalmist LLC. One page plus a 404, built with Astro
(static output) and plain CSS.

The concept is a lab's VHS archive. Each product is a tape with a spine label,
and the interface speaks VCR on-screen display: PLAY, REC, a timecode, and
channel numbers for navigation. The copy stays plain. The mystery is in the
visuals and motion.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
npm run images    # redraw og.png and the icons
```

Run `npm run images` after changing fonts, colors or `public/favicon.svg`.
Its output is committed, so a normal build does not need it.

## Where things live

| What | File |
| --- | --- |
| Facts, product list, placeholders | `src/data/site.ts` |
| Fonts and colors, the only file that names them | `src/styles/tokens.css` |
| Layout and effects | `src/styles/global.css` |
| Head tags, JSON-LD, OSD bar, footer, scroll script | `src/layouts/Base.astro` |
| The five page sections | `src/pages/index.astro` |
| NO SIGNAL page | `src/pages/404.astro` |
| Domain for canonical, sitemap, robots and Open Graph | `astro.config.mjs` |

To add a product, add an object to `tapes` in `src/data/site.ts` and remove one
number from `emptySlots`.

## Placeholders still open

Each placeholder shows in a dashed box on the page, and the build prints a
warning while any are open. The page also ships with `noindex` until all of
them are filled, so search engines do not list it with TODO text in it.

- [ ] Location: `site.location` in `src/data/site.ts`
- [ ] Founder names: `site.founders` in `src/data/site.ts`
- [ ] Contact email: `site.email` in `src/data/site.ts`
- [ ] Date on the Nitruz spine label: `tapes[0].date` in `src/data/site.ts`
- [ ] Confirm the four custom-work lines: `customWork` in `src/data/site.ts`

Founders, email and location are left out of the JSON-LD until they are filled
in.

## Publishing

The site is served at particalmist.com by GitHub Pages from this repo. Every
push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes it. There is no separate deploy step, so treat a push to `main` as a
release.

The domain is attached under Settings, Pages, Custom domain. Its DNS lives at
the registrar: `A` records for `@` pointing at GitHub Pages, and a `CNAME` for
`www` pointing at `particalmist.github.io`.

## Design rules

- **Palette.** Tape black, phosphor off-white, one signal color. The red and
  cyan fringe is an optical effect, and the 404 color bars are the one
  exception.
- **Type.** VT323 for OSD labels and display headings, IBM Plex Sans for
  reading. Both are SIL OFL 1.1 and self-hosted from `src/assets/fonts/`, with
  their license files beside them.
- **Texture.** Faint static scanlines. A slight chromatic fringe on display
  headings. The tracking glitch runs on hover and when a section scrolls into
  view, and never touches body text.
- **Motion.** Every animation sits in one `prefers-reduced-motion` block at the
  bottom of `global.css`. Effects are CSS only. The script moves no content: it
  updates the counter and toggles classes.
- **Easter egg.** The "Be kind. Rewind." sticker in the footer rewinds the
  page. Typing `rew` does the same.
