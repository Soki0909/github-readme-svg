# Width tiers and the config file

A figure can exist in several **width versions (tiers)** × **light and dark**. The reader gets the
one drawn for their column width and theme, so the figure looks made for their screen. How many
versions each figure needs is decided per figure (see "How many versions a figure needs").

## Contents

1. Why tiers, and why by column width
2. Default: four tiers
3. Choosing the drawn width: scaled figures vs fluid figures
4. How many versions a figure needs
5. Snapping slivers
6. `github-readme-svg.config.json`

## 1. Why tiers, and why by column width

- Scaling one desktop figure down makes its text unreadable on a phone; scaling a phone figure up
  leaves a column-wide gap on a tablet and blows the text up. Each tier is laid out again for its
  width (regroup columns, move labels, change line breaks), not resized. Regrouping is not always
  stacking: small items in one column leave a phone's right side empty (`principles.md` section 2).
- GitHub's column is not the viewport (see `github-constraints.md`): at 767px it is 669px, at 768px
  only 406px. Tiers are therefore defined by **column width** and converted to viewport media
  queries per page type by `picture.mjs`.

## 2. Default: four tiers

| Tier | Column served | Drawn at | Typical readers (repository page) | File suffix |
|---|---|---|---|---|
| `narrow` | up to 399px | 324px | phones in portrait (294-364px) | `-narrow` |
| `compact` | 400-554px | 460px | iPad portrait, phones in landscape, desktop windows at 768-931px | `-compact` |
| `mid` | 555-808px | 620px | half-screen desktops, iPad mini and landscape, small laptops | `-mid` |
| `wide` | 809px and up | 838px | laptops and desktops | none |

Files: `<assets>/<name><suffix>-<light|dark>.svg`, e.g. `features-narrow-light.svg`,
`features-compact-dark.svg`, `features-light.svg`. `node <skill>/scripts/picture.mjs tiers` prints the
viewport ranges and scale range of each tier for the current config. The column ranges it prints
overlap the nominal ones above a little (narrow reaches about 414px, for example), because phones
have no scrollbar and the sidebar arrives at 768px; trust its output.

## 3. Choosing the drawn width: scaled figures vs fluid figures

There are two ways to make a figure fill the column, and they want different tiers.

- **Scaled (default).** The SVG has a `viewBox` and is shown at `width="100%"`, so everything,
  text included, scales with the column. Draw each tier near the middle of its band so the scale
  stays roughly 0.85-1.3 and text stays >= 12.5px. Four tiers are enough. The widest tier is shown
  at its native size.
- **Fluid.** The SVG has no `viewBox`, `width="100%"` and a fixed `height`; inside, lines use
  `x2="100%"`, columns are nested `<svg x="50%">`, and right-aligned parts sit in
  `<svg x="100%" overflow="visible">` with negative coordinates. Text never scales, so it can match
  GitHub's body text exactly. Draw each tier at the **narrowest** width of its band and let it
  stretch. Because a wide band leaves empty space on its right, add boundaries: at `680` (splits
  555-808) and, if 320px screens matter, at `324` (columns below 324px, the smallest phones, get a
  version drawn at 254px). That gives up to six tiers; see the fluid example below.
- Versions that come out identical can share one file: leave the tier's file out and the nearest
  smaller version is used (at its native size, or stretched with `"borrow": "stretch"`).

## 4. How many versions a figure needs

Decide per figure; the default four tiers are the most a typical figure needs, not the least.
More versions mean more to draw, check and keep up to date.

| Versions | When it is enough | How |
|---|---|---|
| 1 | The figure reads well at every column width: a fluid figure, a heading drawn at GitHub's heading size, a small figure that still reads when scaled down to the narrowest column (about 294px; `text-size.mjs` tells) | Only `<name>-light.svg` and `<name>-dark.svg`; shown at native size (or fluid) |
| 2 | Only phones need a different layout (for example two columns instead of four), and the figure is fluid or small | A phone version and a wide version; the tiers between borrow the phone version, at native size or, with `"borrow": "stretch"`, filling the column. A scaled (viewBox) figure stretched this way grows its text up to about 2.5x on wide tablets; `text-size.mjs` warns, and then a third version is the fix |
| 4 (default) | The layout changes several times: columns, labels and line breaks move as space grows | One file per tier |
| up to 6 | Fluid figures whose bands are too wide to look balanced | Extra boundaries at 324 and 680 (below) |

Leave out the files of the tiers you do not need; `picture.mjs` merges the ranges of identical
versions into one `<picture>`. Start with fewer versions and add one where the screenshots show a
problem, rather than drawing every tier up front.

## 5. Snapping slivers

Converting column bands to viewport ranges can leave a few-pixel range for a tier (with the
defaults, 768-776px would get the phone version, because the side panel appears at 768px).
Ranges narrower than `snap` (16px) go to the next tier. `text-size.mjs` then checks that the text
there is still large enough.

## 6. `github-readme-svg.config.json`

Optional, at the repository root. Every key has a default.

```jsonc
{
  "page": "repo",            // "repo" | "profile" | "blob", or { "cap": 838, "segments": [[0, 543, -66], …] }
  "scrollbar": 15,           // desktop scrollbar width used for the media queries (0 = assume none)
  "scrollbarFrom": 500,      // below this viewport width, assume a phone (no scrollbar) when checking
  "minViewport": 360,        // narrowest viewport text-size.mjs checks (320 to support the smallest phones)
  "readme": "README.md",
  "assets": "assets/readme",
  "hide": "assets/readme/hide.svg",
  "tiers": [
    { "id": "narrow", "from": 0, "drawn": 324 },
    { "id": "compact", "from": 400, "drawn": 460 },
    { "id": "mid", "from": 555, "drawn": 620 },
    { "id": "wide", "from": 809, "drawn": 838, "suffix": "", "aliases": ["-wide"] }
  ],
  "snap": 16,
  "minText": 12.5,
  "maxScale": 1.35,
  "textLinks": false,         // level 4: check reports every link left as blue text (default true)
  "keep": ["recordings/"],    // figure files used only by generators (silences check's unused warning)
  "align": "absbottom",      // added to every <img>; null to leave it out
  "figures": {
    "features": { "alt": "Three features: …" },
    "title":    { "alt": "Project name", "native": true },
    "toc-01":   { "alt": "01 Overview", "width": "49%", "href": "#overview" },
    "demo":     { "alt": "…", "borrow": "stretch" },
    "divider":  { "decorative": true },          // no alt text needed; rebuild stops on a figure with neither
    "ja-demo":  { "files": "demo", "alt": "…" }  // same files as "demo", alt text for README.ja.md
  }
}
```

- `suffix` defaults to `-<id>`. `aliases` are other spellings found in file names (for example raster
  files named `-narrow`/`-compact` alongside numbered SVG tiers).
- One alt text serves every version, so word it to be true at each width when the layout or order
  changes between them.
- Figure options: `alt`; `width` (applied to every scaled version, e.g. `49%` for a two-column grid);
  `native` (never stretch: headings drawn at GitHub's exact size; not for a heading or row that
  should reach the column's right edge, since it stops short between tiers); `fluid` (auto-detected from the
  SVG); `borrow` (`native` or `stretch`); `href` (wrap each version in a link); `align`; `files` (use
  another figure's files under this region's name, for the same figure with alt text in another language).
  The same options can be written in a region marker: `<!-- github-readme-svg:toc-01 width=49% href=#overview -->`.
- A figure with only `<name>-light.svg`/`<name>-dark.svg` (no tier suffix) is one version for every
  width, shown at native size.
- A `…-still.webp` (either `name-light-still.webp` or `name-still-light.webp`) next to an animated
  WebP becomes the reduced-motion version.

### Example: six tiers for fluid figures

Every version is drawn at the narrowest column of its band; file names carry the band
(`hero-254-light.svg`, `hero-680-dark.svg`), and older raster files named `-narrow`/`-compact` are
picked up through `aliases`.

```json
{
  "assets": "docs/readme",
  "tiers": [
    { "id": "254", "from": 0,   "drawn": 254, "aliases": ["-narrow"] },
    { "id": "324", "from": 324, "drawn": 324 },
    { "id": "400", "from": 400, "drawn": 400, "aliases": ["-compact"] },
    { "id": "555", "from": 555, "drawn": 555 },
    { "id": "680", "from": 680, "drawn": 680 },
    { "id": "809", "from": 809, "drawn": 809 }
  ]
}
```

### Example: a profile README

The profile page has a different column (up to 846px; see `github-constraints.md`), so its bands
differ. Run `node <skill>/scripts/picture.mjs tiers` to see where each one switches.

```json
{
  "page": "profile",
  "tiers": [
    { "id": "xs",     "from": 0,   "drawn": 300 },
    { "id": "narrow", "from": 340, "drawn": 420 },
    { "id": "mid",    "from": 500, "drawn": 620 },
    { "id": "wide",   "from": 720, "drawn": 846, "suffix": "" }
  ]
}
```

Scrollbar default: with `scrollbar: 15`, a tier boundary is placed where a Windows desktop browser
reaches it, so desktop readers are never shown a version that is too wide. Phones without a scrollbar
see the column 15px wider than the boundary assumed, which only means slight upscaling.
