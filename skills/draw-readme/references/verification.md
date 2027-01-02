# Verification

A README figure can be right in a local browser and wrong on GitHub, right on a desktop and
wrong on a phone, right in light and wrong in dark. Verify in this order; each step is cheaper than
the next and catches different faults. Run the scripts from the target repository (or pass
`--root`); `<skill>` is this skill's folder.

## Contents

1. Markup
2. Text size
3. Text fit under other fonts
4. Contrast in both themes
5. Weight
6. On github.com, before pushing
7. Motion
8. After pushing
9. A real phone
10. When GitHub changes
11. Report

## 1. Markup: `picture.mjs check`

```sh
node <skill>/scripts/picture.mjs check [README.md docs/…]
```

Errors (fix all of them):
- a `<source>` whose media mixes `prefers-color-scheme` with width (GitHub rewrites the whole
  media, so the width condition is lost);
- a missing file, a missing `alt` attribute, a missing `hide.svg`;
- two versions of one figure visible at the same width, or none, in either motion setting;
- a `draw-readme:` region whose content no longer matches what `rebuild` would write.

It also lists files in the figure folder that no `.md` or `.html` file mentions: old versions to
delete, or sources a generator uses (a backdrop a recording is baked into), which you name in the
config's `keep` to silence the warning. And it warns about in-page links (`#anchor`) that
match neither an `<a id>` nor the automatic anchor of a text heading.

At level 4 set `"textLinks": false` in the config. Every link that is still text (a Markdown link, an
`<a>` around words, a bare URL) is then an error; links around images, code and comments are not.
A URL alone in backticks gets a warning, unless a linked figure leads to the same address: it may be a link that was lost.

Images outside `<picture>` (`<img>`, `![alt](file)`) are checked for a missing file or `alt` as well.

Warnings are worth reading: alt text repeated on every version or missing from the desktop one, or an alt-less group that shows
nothing at some width (fine for slices of a pieced figure).

Neighbouring pictures count as versions of one figure when their names differ only by a tier suffix or one
word (`hero-xs`, `hero`, `hero-wide`) and they never show together, so names outside the config work too.

## 2. Text size: `text-size.mjs`

```sh
node <skill>/scripts/text-size.mjs [--verbose]
```

For every common viewport width (phones to large desktops, plus both sides of each tier boundary),
with and without a 15px desktop scrollbar, it works out how wide each visible figure is shown and
the smallest font size in it after scaling. Errors below 12.5px; warnings above `maxScale`
(text blown up).

This script and `text-fit.mjs` read every local SVG the README shows, in `<picture>` or not. Lines that start
with `note` count what they could not check: lettering drawn as paths, images from other addresses, missing
files. Look at those by eye; a pass does not cover them.

Text inside `<g data-screen="name">` is left out of both checks. That is only for another page or app shown as a
picture, such as a README scrolling in a frame, whose text was checked where it comes from. A figure's own words,
drawn screens included, never go in there.

Fix by enlarging small text in that tier, drawing the tier narrower, or adding a tier - not by
lowering the threshold.

## 3. Text fit under other fonts: `text-fit.mjs`

```sh
node <skill>/scripts/text-fit.mjs [--fonts "Noto Sans,Noto Sans JP;Arial,Meiryo"]
```

The reader's fonts draw the text, and an `<img>` cuts off whatever leaves its edge. No other check
sees that. The script draws every figure at its narrowest and widest size, with this machine's
fonts and with stand-ins. Text cut off by the figure (or by a nested `<svg>`) is an error; text
running out of its box or over other text is a warning to look at. Slices of one drawing (files with
the same content and different `viewBox`es) are measured together, as the one figure the reader sees. It names stand-in fonts that
are not installed, so nothing passes untested unnoticed.

The usual causes are a figure height that did not grow with one more line, and a heading moved to
`x="-1"` to line up with the text: a bold Japanese character then loses its left stroke. Text
drawn as paths, arrows and icons are not checked; look at those.

## 4. Contrast in both themes

Check every text and line colour against the page backgrounds it will sit on, because figures have
no background of their own: light `#ffffff`; dark `#0d1117`; dark dimmed `#212830` and the
high-contrast themes also get the dark image. Aim for WCAG contrast of at least 4.5:1 for body-size
text, 3:1 for large text (about 24px, or 19px bold) and for lines, arrows and icon strokes that
carry meaning. Muted labels and accent colours are where this usually fails, most often in dark.
Shapes that are pure texture (they carry no information and nothing is lost if they vanish) are
exempt; say in the hand-over which ones those are.

Do it in the generator: list the palette per theme and compute the ratios (relative luminance,
`(L1 + 0.05) / (L2 + 0.05)`), so a palette change is checked every time. Colours given with
opacity are checked after blending with the background, and text on a tinted fill (a card, a
water area, a highlight) is checked against that fill blended over each page background, not
against the page alone. Over gradients, photos and textures (grunge, glass, Aqua gel) the
declared colours are not enough: render the figure with and without the text and measure the
background pixels under each glyph (a low percentile, such as the darkest or lightest 10%), or put
a solid label behind the text. List every text element by what it actually sits on: labels, captions and
numbers placed outside a panel sit on the page background, and are the ones most easily checked
against the panel by mistake. Then confirm by eye in the light and dark screenshots,
and in dark dimmed (`preview.mjs --local --themes dimmed`).

## 5. Weight: `picture.mjs weight`

Lists what one reader downloads at a phone, tablet and desktop width in each theme, with the
largest files. For scale: two READMEs with every part drawn came to about 70 KB and 270 KB sent.
Embedded screenshots and fonts make up most of it: crop, resize and re-encode those first.

## 6. On github.com, before pushing: `preview.mjs --local`

```sh
node <skill>/scripts/preview.mjs --local [--widths all] [--themes light,dark,dimmed] [--reduced-motion]
```

Look at one phone, one tablet and one desktop width first and fix what you see; run
`--widths all` last, as it takes several minutes.

It renders the working copy with GitHub's Markdown API, places it into a real github.com page, and
shoots each width and theme into `readme-shots/`, with an `index.html` for browsing. It reports images
that failed to load, two versions shown at once, figures wider than the column, and shots where
GitHub's page replaced the local README (`injection-lost`). The default run can take longer than two
minutes, so give it a long timeout or run it in the background.

It needs Playwright and the network. A logged-in `gh` is used when there is one; without it the API allows 60
requests an hour. Only the README's text and the repository's name go to GitHub's Markdown API, to be
turned into HTML (ask first when that text is confidential or not on GitHub yet); nothing is published or stored in a repository. The host page is a public repository page (`--host` to change
it), or the owner's profile for a profile README, so a private or unpushed repository is checked the
same way.

Then **open the screenshots and look**. Go through at least: 360-390 (phones), 768 (tablet
portrait and the side panel's arrival), 1024-1180 (tablet landscape, half-screen desktop), 1280
and 1920, in light and dark. Look for:
- awkward line breaks, a lone word on the last line, text touching a box edge;
- figures that look too big or too small next to the body text;
- one side of the column left empty over several items in a row, on phones above all: small items
  stacked in one column (`principles.md` section 2);
- spacing or alignment that differs between figures without a reason;
- lines that seem to join things that are not connected: follow each line from end to end, on phones above all;
- colours that disappear in one theme (a dark line on the dark background);
- links: every linked figure and table-of-contents entry leads to the right place. The local
  preview has no heading anchors (the Markdown API does not make them), so `picture.mjs check`
  matches in-page links against `<a id>`s and text headings, and the real test is a click on
  github.com after pushing;
- anything that merely looks off. Automatic checks never catch ugliness.

Also confirm that the figures are what the generator makes now: run it once more and check that no file under the
assets folder changes.

## 7. Motion: `frames.mjs`

```sh
node <skill>/scripts/frames.mjs assets/readme/hero-light.svg --from 0 --to 6 --step 0.25 --cols 8
```

```sh
node <skill>/scripts/frames.mjs assets/readme/hero-light.svg --times 0,4.6,9     # only these moments
node <skill>/scripts/frames.mjs assets/readme/hero-light.svg --seam              # each loop, end and restart
```

A contact sheet of the animation at fixed times; several files go on one sheet. With `--seam` the two frames of
a pair should match, unless the jump is meant. Check that the first frame is complete and
readable, that nothing overlaps during movement, that landings and loops are seamless, and that
the reduced-motion state (`preview.mjs --reduced-motion`) shows all content.

Use that option rather than a script of your own: Playwright's `reducedMotion` setting changes the page but does not
reach inside an SVG shown as an image, so the figure keeps moving there although it is correct.

## 8. After pushing: `preview.mjs --url`

```sh
node <skill>/scripts/preview.mjs --url https://github.com/<owner>/<repo>/tree/<branch>
```

The real thing, with GitHub's sanitizer and CDN, opened by a signed-out browser: it needs a
public repository (the script stops with a message otherwise). For a private repository, open the
branch page in a browser where the user is signed in, with their consent, and confirm that every
figure loads in both themes. If they do not load for the user, fetch each file's `download_url` from
`gh api repos/<owner>/<repo>/contents/<folder>?ref=<branch>`: a 200 with `image/svg+xml` means that the files are
fine and the fault is in how that page is served. Images are cached for about 5 minutes, so a just-pushed figure may still
show its old version; wait or check the file's own URL. Push only with the user's yes, and use a branch (and, after another yes, a pull request) rather than the default branch while iterating.

## 9. A real phone

When possible, open the branch on a real phone in both themes and with "reduce motion" on. Real
devices differ from emulation in fonts, Safari's rendering of filters and gradients, and touch
targets. Watch for blurred gradient text (draw it as paths) and soft glows.

## 10. When GitHub changes

If figures suddenly switch at the wrong width, GitHub's layout may have changed. Re-measure:

```sh
node <skill>/scripts/measure-column.mjs https://github.com/<owner>/<repo>
```

and put the printed formula into the config's `page`. If GitHub's layout changed for everyone,
tell the user, so the skill's `scripts/lib/config.mjs` and `github-constraints.md` can be updated
upstream (an edit to an installed copy is lost on update).

## 11. Report

When handing over, state what was run and its result (errors, warnings, widths and themes
shot), what you looked at by eye, and what was not verified (for example: no real phone, only
Chromium).
