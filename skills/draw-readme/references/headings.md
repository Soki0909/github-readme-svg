# Headings: what is possible

A README's headings can be drawn and still be real headings. This file says what GitHub keeps when they are,
and which ways of building them work. What they look like comes from the design direction.

## Contents

1. What GitHub keeps for a drawn heading
2. Ways to build a heading
3. A heading system across levels
4. Headings at every width
5. Checks

## 1. What GitHub keeps for a drawn heading (confirmed 2026-12-27)

Re-check: `gh api markdown -f mode=gfm -F text=@test.md` shows the HTML;
`gh api repos/<owner>/<repo>/readme -H "Accept: application/vnd.github.html"` shows a pushed README
as github.com renders it, with the anchors GitHub adds.

| Markup | What happens |
|---|---|
| `## <picture>…</picture>` or `<h2><picture>…</picture></h2>` (any level 1-6) | Stays a real heading: same level, GitHub's heading spacing, the bottom rule under h1 and h2 |
| A heading that is only an image | GitHub's automatic anchor becomes `#`, `#-1`, `#-2`…, and the heading's name in GitHub's outline and permalink is empty (`alt` is not used). Put `<a id="name"></a>` inside the heading for a stable link; GitHub prefixes it with `user-content-`, and `#name` links still work |
| A heading with real text and images mixed (`## <img …> Install`) | Keeps its name in the outline and its automatic anchor from the text. With the image first, the space after it counts: the anchor is `#-install`, not `#install`. Leave the space out, or add an `<a id>`, when links to it matter |
| `<br>` inside a heading | Works: a second line, or a drawn line under the text |
| `<h2 align="center">` | `align` is kept |
| `<img align="absbottom">` / `absmiddle` inside a heading | Kept; `absbottom` puts the image on the text baseline so spacing matches a text heading |
| `<img align="right">` inside a heading | Floats right; it can spill into the next paragraph, and on phones it crowds the text |
| `<details><summary><h3>…</h3></summary>` | A collapsible section whose summary is a real heading |
| `<a href="#…">` around an image inside a heading | Kept, so a heading can itself be a link |

An image not inside a link is wrapped in a link to its own file (see `github-constraints.md`).

## 2. Ways to build a heading

Mix freely. Each item says what it gives and what it costs.

- **The whole heading as one image.** Full control of type, number, labels, layout and motion.
  Cost: the heading has no name in GitHub's outline, it needs an `<a id>`, and it needs versions
  for the widths it is shown at (section 4). Keep the number and the title in one image so they
  never wrap apart.
- **Real text plus drawn pieces.** The heading stays text (searchable, named in the outline,
  automatic anchor) and SVG adds what text cannot:
  - a mark, icon or number before the text (`<img … height="28" align="absmiddle">`);
  - a drawn line, gauge or pattern under it (`<br><img … width="100%" height="6">`, fluid);
  - a small figure after it, inline or floated right (show the float only at wide widths, with a
    `<picture>` that hides it on phones).

  A mark beside real heading text is decoration: give it `alt=""` (the text names the heading;
  `picture.mjs check` does not warn about it there). Wrap it in `<a href="#that-heading">` so
  GitHub does not wrap it in a link to the image file, and give the heading `<a id="that-heading"></a>`, because the
  space after the mark changes the automatic anchor (section 1). Write this markup by hand or from the
  generator: a `github-readme-svg:` region cannot sit on a `## ` line. A region does work inside
  `<h1>…</h1>` on lines of its own.
- **A heading that matches GitHub's exactly.** Draw text at GitHub's heading size (h1 32px, h2
  24px, h3 20px, weight 600) with glyphs placed at widths measured from GitHub's own rendering,
  and place it with `align="absbottom"`. The drawn heading then sits among text headings
  without a seam, and anything can happen to it afterwards (it can change, move or be joined by
  other things) while it starts out looking native.
- **A heading with a stage.** Reserve an area beside or above the title where something
  happens: a scene that acts out the section, the product's UI in miniature, live-looking data, a
  diagram that builds up. The stage moves to a different place per width (right of the title on a
  desktop, above it on a phone) and its motion follows `svg-techniques.md` section 6.
- **A moving heading.** Letters, punctuation, numbers or marks can animate: draw in, swap,
  count up, be carried by something, settle back. Timing, sync, delay and loops are in
  `svg-techniques.md` ("Designing a timeline"). The still state shows the full heading.
- **Labels and second lines.** A small label above or beside the title (a section number, a
  word in another language, a category, a count), or a short line under it. Draw them in the same
  image so the pair stays together.
- **Collapsible sections.** A `<details>` whose `<summary>` holds an `<h3>` (text or image) lets a
  long section start closed.
- **Linked headings and tables of contents.** A table of contents can be a set of drawn entries,
  each `<a href="#anchor">` around a figure, side by side at `width="49%"`; the targets are the
  headings' `<a id>`s.
- **Fonts.** A display typeface for headings can be embedded as a subset or converted to paths
  (`svg-techniques.md` section 5), while body text keeps GitHub's font stack.

## 3. A heading system across levels

Decide for each level (title, part, section, sub heading) whether it is drawn, text with drawn pieces, or plain
text, and what it carries (number, label, picture, motion). Write that down in the generator's data, so that every
heading of a level is made the same way. The lowest levels often stay plain text, which keeps their names in
GitHub's outline.

### Marking where a section starts

GitHub gives a heading 24px above and 16px below, hardly more than the 16px between paragraphs, and
removes `style` and `margin`. So any extra space or line goes inside the heading's image: draw the
heading lower in a taller SVG, or start the viewBox above it (`viewBox="0 -60 838 160"`). `<br>` lines
are no substitute: their height is not yours to set. Two ways:

- **A dividing line on top, then the heading.** About 25px of space, a thin line across the column,
  about 30px, the heading. In the same image, the line cannot drift away from its heading.
- **Space alone**, about 100px on a desktop and 75px on a phone.

GitHub draws its own line under h1 and h2. With a line on top as well, the heading is boxed in
by two; use h3 for the sections (sub headings h4) when the only line should be the one on top.

### Numbers and a table of contents

A drawn table of contents near the top, one linked row per section (`href="#id"`), gives back the
overview that image headings take from GitHub's outline. Numbers (01, 02...) work when the same
number stands in the contents and on the heading; generate both from one list so they cannot
drift.

## 4. Headings at every width

A heading image drawn for a desktop column shrinks on a phone (a 32px title drawn at 838px wide
becomes about 12px at a 324px column). Either:

- draw it at native size and narrow enough for the narrowest column (`native`), so it never
  scales, wrapping long titles onto more lines in the narrow versions; or
- draw versions per tier (`tiers.md`), rearranging rather than scaling: on a phone the stage goes
  above the title and stays small, labels move to their own line, long titles break at meaning
  boundaries (BudouX for Japanese) and are balanced.

Text headings with drawn pieces need this only for the pieces.

## 5. Checks

- In Markdown links, a URL containing parentheses or spaces breaks the link: write it with
  `%28` `%29` `%20`, or use an HTML `<a href>`.
- Leave a blank line after a closing `</h1>` / `</h2>` (and after any HTML block): without it the
  Markdown that follows is not parsed and shows as raw text.
- Every drawn heading has `alt` with the heading text, and an `<a id>`. `picture.mjs check`
  warns about in-page links that match no `<a id>` and no text heading. The local preview cannot
  test anchors (the Markdown API makes none); click them on github.com after pushing, or read the
  anchors with `gh api repos/<owner>/<repo>/readme -H "Accept: application/vnd.github.html"`.
- Turning existing text headings into images removes their automatic anchors. Give each `<a id>`
  the old anchor name, and search the repository for links to it (`README.md#`). A linked
  list of the sections near the top (drawn at level 4) stands in for the outline.
- If the outline matters to the readers (long technical READMEs), keep those headings as text
  with drawn pieces, or accept unnamed outline entries knowingly.
- `text-size.mjs`: heading text at its intended size at every width (a heading shrunk below the
  body size reads as a caption).
- Screenshots at phone and desktop width: floats and stages do not crowd the title or the
  following text.
