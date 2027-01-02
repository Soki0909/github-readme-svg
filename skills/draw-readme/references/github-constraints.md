# How GitHub shows README images

Facts this skill relies on. Each section gives the date it was last confirmed and how to re-check
it, because GitHub changes. When something looks off, re-check before working around it, and
tell the user what changed so it can be fixed in the skill upstream. Where a behaviour needs a
workaround, the workaround is written next to it.

## Contents

1. `<picture>` and themes
2. Images inside SVG
3. Sanitizing
4. Rendering
5. README column width
6. Interaction
7. Testing something new

Quick checks used below:

```sh
# How GitHub sanitizes markup (what survives, what is rewritten)
gh api markdown -f mode=gfm -f text='<img src="a.svg" loading="lazy" class="c" align="absbottom">'
# The HTML the page itself gets, heading anchors included, for a pushed file on any branch, private or not
gh api "repos/<owner>/<repo>/contents/<path>.md?ref=<branch>" -H "Accept: application/vnd.github.html"
# Headers on an image file in a repository
curl -sI https://raw.githubusercontent.com/<owner>/<repo>/<branch>/<path/to/file.svg>
```

## 1. `<picture>` and themes (confirmed 2026-12-27)

Re-check: `gh api markdown` shows the `<themed-picture>` wrapper. The media rewrite happens in the
browser: set Settings → Appearance to Light (not "sync with system"), open a README whose
`<source>` combines a width and a theme condition, and inspect the `media` attribute.

- GitHub wraps every `<picture>` in a `<themed-picture>` element. For a user who fixed their
  GitHub appearance to light or dark (instead of "sync with system"), GitHub **rewrites the whole
  `media` attribute** of any `<source>` that mentions `prefers-color-scheme`: to `not all` when the theme
  does not match, or to `(prefers-color-scheme: light),(prefers-color-scheme: dark)`, which always
  matches, when it does.
- So a source like `(max-width: 700px) and (prefers-color-scheme: dark)` loses its width
  condition for those users, and a desktop shows the phone version.
- **Rule:** a `<source>` with a theme condition has nothing else in its `media`. Width conditions go
  in a separate mechanism: one `<picture>` per width version, each starting with a source that swaps
  the image for a 0x0 `hide.svg` at widths where that version is not used:

  ```html
  <picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/x-narrow-dark.svg"><img src="assets/readme/x-narrow-light.svg" width="100%" align="absbottom" alt="(full description)"></picture><picture>…next version…</picture>
  ```

- `prefers-reduced-motion` is not rewritten, so it may share a `media` with width conditions.
- `themed-picture` knows only light and dark. Dark dimmed and high-contrast themes get the dark
  image, so never fill a figure with the page colour (it shows its edges there). Panels with their
  own surface colour are fine; check them on dark dimmed (`#212830`; dark is `#0d1117`, dark high contrast
  `#010409`).
- If the GitHub appearance and the OS disagree, GitHub swaps versions after load; such readers
  download both. Unavoidable from the README side.

## 2. Images inside SVG (confirmed 2026-12-27 in Chromium, WebKit and Firefox, and on an Android phone)

Re-check: `curl -sI` on a raw SVG shows
`Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; sandbox` and
`Cache-Control: max-age=300`. Inline `<style>` in the SVG is allowed; anything fetched is not.

- README images are served from `raw.githubusercontent.com` (via GitHub's image proxy for remote
  URLs) with `Content-Security-Policy: default-src 'none'`. An SVG shown through `<img>` cannot load
  anything external: no web fonts, no linked images, no scripts.
- **Embed** photos as Base64 JPEG and fonts as subset Base64 `@font-face` inside the SVG.
- SVG is served gzip-compressed, which cancels most of the Base64 overhead (measured 2026-11: an SVG with
  three embedded JPEGs, 94KB on disk, transferred as 59KB; splitting the JPEGs out would have cost
  68KB in three requests).
- CSS animations and SMIL inside an SVG shown as `<img>` do run, from the moment the image loads. In
  Chromium and WebKit they go on while the figure is off screen; Firefox holds them there and goes on
  when the figure is scrolled to. So a one-time entrance has usually finished before a reader further down
  gets there: loop the motion, and keep the content in place throughout.

## 3. Sanitizing (confirmed 2026-12-27)

- GitHub strips `loading`, `decoding`, `role` and every `aria-*` attribute; README images cannot be lazy-loaded. Keep the total weight
  in mind (animated WebP is usually most of it).
- Images get `max-width: 100%`: a figure wider than the column is scaled down, along with its text.
  `text-size.mjs` accounts for this.
- Raw images are cached for about 5 minutes (`Cache-Control: max-age=300`). After pushing a change,
  wait or use a new file name before judging it on github.com.
- An `<img>` that is not inside a link is wrapped in `<a target="_blank" href="(its own src)">`, so
  clicking a figure opens the image file. Wrap a figure in your own `<a href>` when it should lead
  somewhere (a section, a demo).
- Allowed HTML is a subset: `<picture>`, `<source>`, `<img>` with `width`, `height`, `align`,
  `alt`; `<a href>`, `<a id>` (GitHub prefixes ids with `user-content-`; links to `#id` still
  work); `<p align>`, `<div align>`, `<table>`, `<details>`, `<sub>`, `<sup>`, `<br>`, `<span id>`, `title`. No `style`
  (GitHub sets its own `max-width: 100%`), no `class`, no scripts, no `<button>` or `<iframe>`.

## 4. Rendering

Confirmed 2026-12-27, the last two on a real phone (mid-range Android 16, Chrome 159). To re-check, compare a figure on
a real device with the same figure without the feature.

- `align="absbottom"` on an `<img>` removes the gap under inline images (6px at body size),
  so figures stack without seams. Inside `<h1>`/`<h2>`, an image heading keeps GitHub's heading spacing and underline.
- iOS Safari rasterises SVG text filled with a gradient (and content under `mask`/large `filter`)
  at 1x before drawing it, so it looks blurry on Retina screens. Draw gradient text as `<path>`
  outlines; keep filters to glows behind vector shapes. (iOS seen 2026-11. On the Android phone gradient, masked and
  filtered text were all as sharp as plain text.)
- Animated WebP inside an SVG makes the browser repaint the whole SVG every frame; with several
  recordings the figure stutters. Keep recordings as separate `<img>` pieces. (Seen 2026-11. On the Android phone three small
  clips in one SVG kept their full 25 frames a second, so a few small ones are fine.)

## 5. README column width (confirmed 2026-12-27)

Re-check: `node <skill>/scripts/measure-column.mjs https://github.com/<owner>/<repo>` (and a profile
URL for the profile page).

The column (the content box of `article.markdown-body`) is not the viewport width: GitHub adds side
panels at 768px and 1012px. Confirmed 2026-12-27, logged out, headless Chromium (no scrollbar):

| Page | Column width |
|---|---|
| Repository page | viewport − 66 up to 543px; − 98 from 544 to 767; − 362 from 768 to 1011; − 442 from 1012; at most 838 |
| Profile page | viewport − 82 up to 767px; − 370 from 768 to 1011; − 434 from 1012; at most 846 |
| File view (`/blob/…/README.md`) | viewport − 66 up to 767px; − 98 from 768 to 1011; − 419 from 1012; at most 1012 |

Measure one page at a time: after many page loads in a row GitHub refuses the whole network address, `git push`
included, for some minutes. Open the page anew at each width when measuring; resizing one page misleads. The file view opens with a 320px
file list, but keeps a 256px one after the window has been small, and the column is then 64px wider.

Desktop browsers on Windows and Linux have a 15px scrollbar that makes the column 15px narrower
at the same viewport width; phones and macOS overlay scrollbars do not. Typical devices on a
repository page: phones 294-364px, iPad portrait and phone landscape 458-482px, half-screen
desktops about 570px, iPad mini 646px, iPad landscape 738px, laptops and desktops 823-838px.

## 6. Interaction (tested 2026-12-27, in GitHub's rendered HTML placed in a github.com page)

A README's SVG is an `<img>`, so nothing inside it reacts to the reader. Interaction comes from
HTML around the images. "Seen" means checked on the rendered page; "inferred" means it follows
from how `<img>` works but was not observed directly. Behaviour inside the SVG was seen in Chromium, WebKit
and Firefox; the rest in Chromium. Taps on an Android phone gave the same results.

| Tried | Result |
|---|---|
| `:hover` inside the SVG | does nothing (seen) |
| `:focus`, `:target`, links, SMIL `begin="click"`, a checkbox in `foreignObject` inside the SVG | nothing in the SVG reacts: GitHub wraps the image in a link, so clicking opens the SVG in a new tab (`:hover`, `begin="click"`, links and the checkbox seen; `:focus` and `:target` inferred) |
| `<svg>` written directly in the Markdown | removed (seen) |
| a bare `<img>` inside `<summary>` | wrapped in a link; clicking opens the image instead of toggling (seen) |
| `<picture>` inside `<summary>` | not wrapped; clicking toggles, and the theme swap still works (seen) |
| `<details open>` | kept (seen) |
| `<details name="...">` (only one open at a time) | `name` gets the prefix `user-content-`, and groups still work: opening one closes the others with the same name, not those with another; closing a section above shrinks the page and the clicked heading can scroll out of view (seen) |
| images wrapped in links to other Markdown files (tabs as pages) | works, but leaves the page (seen) |
| CSS animation cycling through states | works, but the reader cannot choose (seen) |
| `<img align="top/middle/absmiddle">` inside `<summary>` | kept; the disclosure triangle sits at the image's top or middle, never beside the heading text (seen) |

So a drawn heading that toggles a section is `<details><summary><picture>...</picture></summary>`.
The disclosure triangle (17px on a desktop, 13px on an Android phone) shares the line with the image, so draw
such headings at about 93-97.5% of the column and check text size with that factor; their left
edge then sits that far to the right of other figures.

`gh api markdown` and the real page differ on link wrapping (the API output may not show the
wrapping link the page adds), so behaviour that depends on it is checked on the real page.

## 7. Testing something new

When it is unclear whether GitHub allows something, test it rather than guess:

This publishes the test page when the repository is public, so get the user's yes before pushing. A private test
repository works too.

1. Make a branch with a test page (`experiments/<topic>/README.md`), one numbered section per
   variant, each drawn so that success is visible at a glance (a figure that turns green when the
   method works).
2. Push and open the page on github.com, signed out when the repository is public; check light
   and dark, a phone and a desktop width, and inspect the rendered HTML for what was rewritten.
3. Write the result into a table like the one above: what was tried, the result, the date, and
   whether it was seen or inferred. Keep the branch until the finding is recorded, then ask before deleting it.
