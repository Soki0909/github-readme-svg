# What in a README can be drawn

The parts of a README that can become SVG (or SVG with embedded images and WebP pieces). It is a list
of possibilities, not a checklist: below level 4, most works draw only a few of these. The level is
the user's choice (`SKILL.md`, "Ask how far to go").

## Contents

1. Parts that can be drawn
2. Parts that stay text
3. Drawing everything (level 4)

## 1. Parts that can be drawn

| Part | What drawing it allows | Notes |
|---|---|---|
| Title (h1) | Own typeface, logo and name together, the tagline the README already has, motion, a look that matches GitHub's exactly | `headings.md` |
| Part, section and sub headings | Numbers, labels, a stage beside the title, motion, a visible hierarchy | `headings.md` |
| Table of contents | Linked entries as cards or a map of the README. As text, a plain list: a Markdown table does not span the column | One linked figure per entry (`href`, `width="49%"` for two columns) |
| Hero or key visual | What the work is, at a glance | The same facts also stand in the text |
| Tagline or one-line pitch | Emphasis and type that Markdown cannot give | Keep it short; alt carries the words |
| Feature cards | A grid that rearranges per width | Columns on desktop; on phones two to a row, or picture beside text. A stack only when each card fills the width (`principles.md` section 2) |
| Diagrams | Architecture, data flow, sequence, state, how it works | Generated from the same facts as the text |
| Steps and timelines | Order, progress, what happens when | Can animate along the order |
| Numbers and charts | Big numbers, comparisons, benchmarks, results | Honest scales; values printed beside marks |
| Screenshots and device frames | Real screens in a frame, cropped and annotated | Embedded JPEG/WebP; real screens look different from illustrations |
| Recordings | A moving screen beside drawn text | WebP only for the moving area |
| Screens drawn in SVG | The part of the interface an explanation is about | Real or drawn is the user's choice ("Ask how to show the product's screen" in SKILL.md); never passes for a screenshot |
| Link cards | Demo, docs, store, paper, video as designed cards | Each wrapped in `<a href>` |
| Labels in the style of badges | Version, licence, status in the work's own design | Live values cannot update unless a generator refreshes them |
| Callouts and notes | A designed note, tip or warning | GitHub's own `> [!NOTE]` alerts are text and may be enough |
| Tables | Rows with the work's own rules, marks and type; a comparison, a spec sheet, a timetable | See section 3; a table whose values are copied stays text |
| Dividers and section breaks | Rhythm between parts, a motif that recurs | Thin and fluid (`width="100%"`) |
| Quotes and feedback | Testimonials, reactions from users or judges | Quote exactly; say where it is from |
| Team and credits | People, roles, acknowledgements | Names also in alt |
| Closing card or footer | A sign-off, links, a last image of the work | |
| Inline marks in text headings | An icon, number or colour mark beside real heading text | Keeps the heading's name in the outline |
| Profile README parts | Introduction, activity and language cards, contact links | Data cards need a generator run on a schedule |

## 2. Parts that stay text

- Commands, code and configuration - anything a reader copies. Install and usage steps can be
  drawn at level 4, with the sentence that holds the command or file name kept as text. A URL to open is a link, not something to
  copy: at level 4 it is drawn as a button ("Links and buttons" below).
- Licence text, long explanations, and reference tables whose values readers copy.
- Below level 4, links that readers need to copy (at level 4 links are drawn; the address of a linked
  image can still be copied from the browser's menu). At every level, anything search engines and screen readers must read in
  full (a drawn element's alt text carries its content, but it is not a substitute for long text).

## 3. Drawing everything (level 4)

How to draw each part without losing what the Markdown gave. The forms themselves come from the design
direction (`SKILL.md` step 3).

- **Tables.** On phones change the form (row name above its value) rather than narrowing the columns. The alt
  text gives every row as "name: value". Several rows with links become one figure per row, in one `<p>`.
- **Lists.** Keep every item in the alt text. A list of links becomes one linked figure per link (`href`).
- **Links and buttons.** No blue link text is left at level 4: every link becomes a linked figure
  that looks as if it can be pressed. One link inside a sentence pulls the whole page back to a
  document, so do not stop at the links that already stood alone.
  - Take the sentence apart: the sentence keeps the fact, and a button right after the paragraph
    carries the link. "See [release notes] for going back" becomes a sentence and a button "Release
    notes". A list step says "with the button above".
  - A bare URL is a link too, because GitHub makes one from it. Draw its sentence, word for word, as the
    button: "Open http://localhost:5173 in the browser." becomes one linked figure that shows and
    links to that address. Do not turn the URL into code instead: the blue goes, and so does the link.
  - Form: something that looks pressable, the same everywhere, with a mark for what happens: opens a page,
    downloads, moves within the page. Never let a figure that is not a link look like one.
  - Say where it goes: a label that names the target or the action, and a short note (beside it on
    a desktop, inside it on a phone). On a phone the button spans the column.
  - `alt` is the label and note, so a failed image still leaves a readable link. Merge links to the
    same place that stand next to each other.
  - Set `"textLinks": false` in the config, so that `picture.mjs check` reports any link left as text.
- **Steps.** Draw the number, the name of the step and what the screen shows; the sentence with the
  command or file name stays Markdown right below it, close enough to read as part of the step.
- **Callouts.** Draw them with their own colour and shape, but keep a security or data-loss warning
  as text as well: it has to be readable when images fail.
- **Dividers.** A line that marks the start of a section goes into the heading's own image, where it cannot
  drift away from the heading (`headings.md` section 3).
- **Headings.** See `headings.md`, including how to keep old links working.
- **Paragraphs stay text.** They are what is searched, translated, selected and read aloud. Shorten
  a paragraph that only repeats the figure next to it; do not drop facts.

Check at this level: no information exists only inside an image without alt text; the page still
makes sense read as alt text alone; the total weight one reader downloads (`picture.mjs
weight`) stays reasonable; no text is cut off (`text-fit.mjs`), the likeliest fault with this many
figures; two figures in a row do not look like one broken figure.
