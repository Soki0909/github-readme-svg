# What must hold, and why

A README made of SVG is correct when it shows as intended on GitHub for every reader, loses nothing the
text had, and says only what is true. These rules serve that. They say nothing about how it should look.
How to do each one is in the other references.

## Contents

1. It works on GitHub
2. It fits every width and theme
3. The text can be read
4. Nothing is lost
5. It is true

## 1. It works on GitHub

- **Nothing that GitHub removes or blocks.** No JavaScript, no external fonts or images inside an SVG, no
  CSS that GitHub strips (`github-constraints.md`). Check on github.com, not only in a local browser.
- **SVG for everything that can be drawn**: crisp at any zoom, real text, CSS animation, cheap to render in
  many versions, checkable by scripts, small after gzip.
- **Raster only for photos and screen recordings.** Embed still photos in the SVG (JPEG, Base64). Show a
  recording as animated WebP only for the moving part, with the text around it kept as SVG pieces
  (`svg-techniques.md` section 5). A whole figure as one WebP makes its text blurry.
- **Generate, do not hand-edit.** Every version of a figure, its alt text and any text-only README come
  from the same data, so they cannot disagree.

## 2. It fits every width and theme

- **Lay each version out for its width** instead of scaling one image (`tiers.md`).
- **Use the width of the column, on a phone too.** Small items stacked in one column leave the right half
  empty all the way down, as if the figure were broken. Use one column only when each item reaches across
  it; otherwise put small items two to a row, set the picture beside its text, or let the picture span
  the column. At 294-324px, half the column is about 140-155px, or 9-10 Japanese characters a line at
  14-15px, so long descriptions want the full width. Ragged space after paragraphs, table rows and short
  headings is normal.
- **Never fake the page background.** A rectangle filled with the page's own white or black shows its edges
  on other GitHub themes (dark dimmed, high contrast). A panel with its own surface colour is fine when it is
  drawn per theme.
- **Draw light and dark separately** rather than inverting, and check the contrast in both
  (`verification.md` section 4).

## 3. The text can be read

- **Rendered text is at least 12.5px at every width** (`text-size.mjs`). Body-size text is 14-16px at the
  drawn width, and a version that is shown scaled down needs more: at least 12.5 divided by its
  smallest scale. A tier drawn at 400 and used down to 340 scales to 0.85, so it needs 15px.
- **Body-size text uses GitHub's own font stack**, so that it needs no font file and stays continuous with
  the page. Titles, numbers and labels may use an embedded typeface.
- **Break lines properly.** Never split a word; for Japanese, break at phrase boundaries (BudouX).

## 4. Nothing is lost

- **Every image has alt text that carries its content** (numbers, names, steps), on the desktop version only,
  so that a screen reader reads it once (it reads hidden versions too) and a failed load still shows it to most readers.
- **Copyable things stay text**: commands, code, configuration and version numbers people type. A figure may
  introduce a step; the command itself follows it as text.
- **Links keep working.** A drawn link is wrapped in its own `<a>` and can be recognised as a link; a drawn
  heading gets an `<a id>`, because GitHub gives it no usable anchor.
- **Respect "reduce motion".** Stop every animation under `prefers-reduced-motion: reduce`, and make sure the
  stopped state shows all content. For an animated WebP, provide a still version.

## 5. It is true

- **Facts come from the source.** Check every claim and number against code, docs or the author.
- **The reader can tell what is real.** Real screenshots and recordings sit in a plain device or browser
  frame, with the URL in the address bar for websites. A drawn screen never passes for a real one.
- **Do not freeze live information.** Build status, versions, download counts and the like change; leave them
  to badges or text rather than drawing a snapshot that goes stale.
