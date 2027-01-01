# SVG techniques for README figures

How to draw figures that stay sharp and survive GitHub's restrictions. What GitHub does and why is in
`github-constraints.md`; headings are in `headings.md`; links and other parts are in `elements.md`.

## Contents

1. The generator
2. Text
3. Shapes, colour and themes
4. Fluid figures (text that never scales)
5. Photos, fonts and recordings
6. Motion
7. File size

## 1. The generator

- One script (or a small package) per repository, in the repository's language. Data first
  (features, numbers, steps, labels, alt text), then one drawing function per figure that takes
  `(tier width, theme)` and returns SVG text. Write every tier × theme in one run.
- Keep a tiny shared toolkit: theme palette, `text()` with measured width, line breaking, and
  one helper for each recurring component. Ten figures built from the same few
  helpers look like one system.
- Never hand-edit output. Commit the generated files (GitHub serves them as they are).
- Round coordinates to 0.5px or less; keep the SVG readable (one element per line) so diffs mean
  something.

## 2. Text

- **Real `<text>`, not outlines**, for anything that is read: it stays sharp, can be searched and
  checked by scripts. Outline only display lettering in an embedded face, and gradient-filled text
  (section 3).
- **GitHub's font stack** goes in a `<style>` block on the root, so that a `font-family` attribute on a
  single `<text>` still wins; a `text{...}` rule would override it.
  - Body: `svg{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"}`
  - Code: `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace`
  GitHub's own list now starts with `"Mona Sans VF"`, but the page does not load that font for a signed-out
  reader, so the text still falls to the system fonts above (seen 2026-12-27; signed in was not checked).
- **Measure before placing.** The reader's own font draws the text, so widths differ by platform:
  Japanese can be about 14% wider on Android or Apple than in Windows' Yu Gothic UI, Latin differs less.
  Measure with a table of glyph advances or in a headless browser, lay out for the widest, and leave
  about 10% slack inside boxes. `text-fit.mjs` then tries stand-in fonts. For a label that must fill an
  exact width, `textLength` with `lengthAdjust="spacingAndGlyphs"` pins it.
- **Line breaking.** Break Latin at spaces only; for Japanese and Chinese use BudouX
  (`budoux` on npm and PyPI) to get phrase boundaries, then fill lines greedily by measured width.
  When it cannot be installed, break by hand at phrase boundaries (after particles, never inside
  a word or before a closing bracket) and keep the breaks in the generator data.
  In Japanese no line starts with 「・」「、」「）」 or ends with 「（」. Avoid last lines of one word or
  one or two characters, and balance headings over two lines. Put each line in its own `<text>` or
  `<tspan x dy>`.
- **Sizes**: 14-16px at the drawn width for body text, and never below the "smallest text" that
  `picture.mjs tiers` prints for the tier.
- **Passing for GitHub's own Markdown** (a figure that reads as ordinary Markdown at first):
  measure GitHub's rendering in a headless browser and draw with the same values. Measured on a
  repository README 2026-12-27 (re-check when GitHub changes): body 16px, line height 24px, baseline 18px
  below the line top; h1 32px, h2 24px, h3 20px, weight 600; inline code 13.6px monospace with
  5.44px side padding on a 6px-radius background; list indent 32px, 4px between items, bullets a
  filled circle (r 3), an open circle (r 2.75), a square (6px); table cells 6px by 13px with 1px
  rules, a 600-weight header row and a tint on even rows. Draw each line as one `<text>` and let
  the browser space the letters (placing letters one by one drifts from real text); measure the
  advances of the characters you use beforehand (store them as data, so builds are repeatable)
  for line breaking and for where characters can stand.
- **Emoji** render with the reader's emoji font. Use them only where a different look per platform
  is acceptable.

## 3. Shapes, colour and themes

- Draw panels, bands and cards per theme, and test them on dark dimmed (`#212830`) as well as dark.
- GitHub's own neutrals, for text that sits next to the page's text and for contrast checks:
  light text `#1f2328`, muted `#59636e`, border `#d1d9e0`;
  dark text `#f0f6fc` (`#d1d7e0` in dark dimmed), muted `#9198a1`, border `#3d444d`.
- Put the palette in CSS classes (`.fg`, `.muted`, `.box`, `.accent-1`) and write the theme by
  swapping one class table; drawing code then never mentions a hex value.
- **Gradient text: draw it as `<path>`.** iOS Safari rasterises `<text>` with a gradient fill at low
  resolution, so it looks blurred. Convert those glyphs to outlines at build time (e.g. with
  `opentype.js` or fontTools from the embedded font) and measure them with the same font.
- **Other gradients** are `<linearGradient>` or `<radialGradient>` with stops from the theme's palette.
- **Glow and shadow**: draw only the blur through the filter and the sharp shape again on top,
  outside the filter. Filtered content is rasterised and goes soft on some browsers.
- Draw arrowheads as small paths from the shared arrow helper, so every arrow in every figure
  has the same head and the line can stop exactly at it.

### Charts and numbers

- Pick the scale for honesty first: a linear scale when the size of the gap is the point; a log
  scale only with labelled ticks, and say so in the figure.
- Put the value as text next to its mark, so the chart needs no axis to read, and keep units
  that differ (time and memory) out of one shared scale.
- Bars of a few pixels are fine when the value is printed beside them; do not exaggerate the
  small ones to make them visible.

## 4. Fluid figures (text that never scales)

When text must match GitHub's body exactly at every width, draw a figure that stretches instead of
scaling:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="180">   <!-- no viewBox -->
  <line x1="0" x2="100%" y1="0.5" y2="0.5" class="ln"/>               <!-- full-width rule -->
  <text x="0" y="40">Left column</text>
  <svg x="50%" y="0" overflow="visible">                               <!-- second column starts mid-way -->
    <text x="12" y="40">Right column</text>
  </svg>
  <svg x="100%" y="0" overflow="visible">                              <!-- right-aligned group -->
    <text x="-8" y="40" text-anchor="end">→</text>
  </svg>
</svg>
```

- In the README the `<img>` gets `width="100%"` and the same `height`; `picture.mjs` detects this
  (no `viewBox`, `width="100%"`) and writes it.
- Draw for the narrowest column of the band; content placed with `%` spreads out as the column
  grows. Bands are wider in px than they look, so use more tiers (see `tiers.md`).
- Rotations and scaling inside need `transform-box: fill-box` and a `transform-origin`, because
  there is no viewBox to anchor to.

## 5. Photos, fonts and recordings

- **Photos and screenshots inside an SVG**: JPEG (or WebP) as a Base64 `data:` URI in `<image>`,
  sized to 2× the drawn size. gzip on the wire offsets most of Base64's growth.
- **Accent fonts**: subset to the characters used (fontTools `pyftsubset`, `glyphhanger`), embed as
  WOFF2 in `@font-face` with a data URI, or convert to paths. Declare the `font-weight` the subset has,
  or the browser fakes bold. Most Google Fonts are OFL: put the
  licence text in the repository (for example `assets/readme/fonts/OFL.txt`) and check whether the
  font has a Reserved Font Name. Commercial fonts from a deck often forbid embedding or outlining;
  use them only when their licence allows it.
- **Screenshots and slides**: embedding them publishes them. Check them for personal data
  (names, emails, chat contents, tokens) and ask the user when they come from outside the
  repository.
- **Screen recordings**: animated WebP only for the moving screen area. Cut the figure into pieces -
  SVG for the text and frames, WebP for the screen - and place them edge to edge in the README
  (several `<picture>`s on one line, no spaces between them, `align` set). The text stays vector and
  the WebP stays small. A `-still` WebP of the first meaningful frame serves reduced motion.
  Encode with `ffmpeg -c:v libwebp_anim` or `img2webp`; keep frame rate and colours modest.
- Real screens sit in a plain device or browser frame, never inside an illustrated device. Draw the
  frame's address bar as its own fluid SVG above the recording, so its text never shrinks.
- **Capturing real screens**: script it (Playwright), so that retaking is one command; keep the
  script with the generator and note when to run it. Shoot phone and desktop viewports, light and
  dark, rather than scaling one shot. For a recording, start from a state that shows the point
  within a second or two, keep pauses short, choose the still where the point is most visible, and
  look through the frames of every version before publishing: each take can differ.
- **Screens drawn in SVG**: draw only the parts the explanation needs, in the product's own colours
  and wording, with invented data that looks like samples. Leave out the browser frame and
  address bar that mark a real capture, and call it a drawing or diagram in the alt text or caption.

## 6. Motion

- CSS `@keyframes` in the SVG's `<style>`, or SMIL (`<animate>`, `<animateMotion>`) for paths. No
  script.
- Always add
  `@media (prefers-reduced-motion: reduce){*{animation:none!important}}` and, for SMIL, a still
  alternative (or hide the moving part in that media query). Give every element its finished,
  visible look in the base style and put "hidden" only inside keyframes, so that wherever the
  animation is stopped or absent, everything shows.
- Start after a short delay (`animation-delay: 1-2s`) from a still, readable state.
- Stagger loops with negative delays when things should not move in unison.
- Use `transform-box: fill-box; transform-origin: 50% 100%` for things that bob, squash or land.
- Motion around text never moves the text, and nothing covers a word while it is being read.

### Designing a timeline

When several things move together (a sequence that shows how the product works, a small story),
design time first, then the keyframes:

1. **Write the timeline as data** in the generator: one loop length and a list of beats, each with
   a start and end in seconds and what happens (for example: still 0-5s, action 5-12s, settle
   12-15s; loop 15s).
2. **Give every element the same loop length** and express its keyframes as percentages of that
   loop, computed from the beats. Then elements stay in sync forever, and changing one beat moves
   everything after it.
3. **Put the rest inside the loop.** `animation-delay` applies only once, before the first run; a
   pause that should happen every loop is a stretch of keyframes where nothing changes.
4. **End where you started**, so the loop has no jump; the "settle" beat brings everything back.
5. **The still state is the reading state**: the base style (what reduced motion and a stopped
   animation show) and the loop's first frame both have all content in place, so a reader who
   arrives at any moment of the first second sees a complete figure. Nothing may be hidden at 0%, not
   even for an instant: an image that is still off screen can be held at its first frame (Firefox), and shows up blank.
6. **Check beats, not just the loop**: shoot `frames.mjs` at each beat boundary and halfway through
   each beat. Motion bugs are invisible in a single screenshot.

## 7. File size

- Aim for figures in the tens of KB after gzip; a whole README under ~1-2MB on a phone (recordings
  are most of it).
- Share nothing between files (no external `<use href>`); each SVG must stand alone.
- Prefer a few `<path>`s over many tiny shapes; strip metadata; but keep the output readable.
