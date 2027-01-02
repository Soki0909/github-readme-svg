---
name: draw-readme
description: Makes and fixes the images in a GitHub README or profile README - SVG titles, section headings, diagrams, cards, tables, buttons, framed screenshots and animation - in any style the user wants, drawn for light and dark themes and every screen width, and checked on a real github.com page. Use it when the README the user describes needs drawn or moving parts, even if they never mention SVG or this skill. It should look like a landing page, open with a title image, have designed headings, show how something works in a figure, have a character that moves, match the look of the app or site, or read well on phones and in dark mode. Also use it when README images are blurry, tiny, cut off, wrong on phones or in one theme, or not shown by GitHub. Japanese examples - 「READMEの図を作って」「READMEをLPみたいにしたい」「READMEの見出しをデザインして」「READMEに動くイラストを入れたい」「プロフィールのREADMEを凝ったものにしたい」「スマホでREADMEの画像が崩れる」. Not for writing or tidying README text, adding badges, or pages shown outside GitHub.
license: MIT
metadata:
  version: "1.0.1"
---

# draw-readme

Builds a README out of SVG figures that show correctly on GitHub: sharp, in both themes, at every column
width, with nothing lost from the text. What it offers is the mechanism: how GitHub treats images, how to
generate and serve the versions, and how to check them on a real github.com page. It prevents the
breakages that are known and checks for them, and sets no ceiling on what the README can look like.

| | Decided by |
|---|---|
| How figures are built, served and checked on GitHub | This skill |
| What the README says: sections, order, wording | The user. Settled before this skill starts (step 1) |
| What it looks like: concept, colour, type, layout, motion | The user, the repository or a design skill (step 3). This skill only keeps what they leave open from falling back to a template |

Reply to the user in their language. Write the README in the language the repository uses. Add no sections,
badges or emoji of your own.

## Rules that always hold

Read `references/github-constraints.md` before drawing anything, and `references/principles.md` for the
reasons.

- **The SVG is an `<img>`.** No JavaScript, external fonts or images, hover or click inside it. CSS
  animation and SMIL run. Interaction comes only from HTML around it: links and `<details>`.
- **Use `<picture>`, with width and theme in separate `<source>`s.** GitHub rewrites any `media` that
  mentions the colour scheme. `picture.mjs` writes the markup.
- **Draw each version for its width**, using the whole column. The README column has its own set of widths
  (`references/tiers.md`).
- **Draw light and dark separately**, and never fill a figure with the page's own colour.
- **Text is real `<text>`**, in GitHub's fonts at body size, at least 12.5px at every width.
- **Nothing is lost.** Commands, code and anything meant to be copied stay Markdown, every figure has alt
  text that carries its content, and reduced motion shows everything.
- **The README's own words stay.** A request about the look is not permission to edit the text. Keep every
  sentence as written, in Markdown or, word for word, in a figure and its alt text. Do not reword, add a tagline,
  or correct a claim. If the text and the code disagree, leave the text and say so in the hand-over.
- **Links keep working.** Whatever could be clicked before still can, and goes to the same place. At level 4
  (step 2) every link, a bare URL in a sentence too, is drawn as a button and no blue text is left. Below level 4 links
  stay text. Putting a URL in backticks is not a way out at any level: it removes the link GitHub makes from it.
- **The title stays the page's `<h1>`**, and a drawn heading stays inside its heading tag.
- **The user's work is safe.** Ask before committing, and before pushing, opening a pull request or merging; one
  question can cover several of them. What the user already asked for needs no second question. Leave files and
  changes that are not yours as they are.
- **Nothing is invented.** Facts come from the source, and a drawn screen never passes for a real one.
- **Generate every file from code** with its alt text in the same data. Never edit an SVG by hand.
- **Look at the result inside a github.com page** before calling it done.

## Which steps a request needs

Look at the README first. If it has nothing to show yet (only a name, a template, empty headings), the
answer to any request for a better look or for figures is step 1 alone: say what is missing, ask who
writes it, and stop without changing a file. This holds when nobody can answer, too: end with the question.

| Request | Do |
|---|---|
| The look of a whole README | Every step |
| One figure (a title, a chart, a diagram) | Steps 3 and 5 to 9 for that figure, in as few versions as it needs. In step 5 the figure is its own draft |
| Headings | `references/headings.md`, then steps 3 and 5 to 9 |
| Existing figures fail on phones or in dark mode | Draw the missing versions, `picture.mjs rebuild`, then step 8 |
| A figure is blurry, tiny, cut off or not shown | Locate it with `picture.mjs check`, `text-size.mjs`, `text-fit.mjs` and `preview.mjs`, fix the source, then step 8 |

Before the first change of any of these:

- Run `git status`. If the README has uncommitted changes, or the folder is not a git repository, copy every README
  you will edit to `readme-shots/before/`, so that the user's version can be compared and put back. Do not use
  `git stash`, `git checkout` or `git reset` on the user's changes.
- Use figure names that are still free in the figure folder. Files there that the request is not about may be in use
  elsewhere: do not overwrite or delete them without asking.

`<skill>` below is the folder holding this file. Run its scripts from the target repository.

## 1. Check the request and the content

If the request does not say whether the look or the text should change ("improve my README"), ask. If
it is the text, this skill is not needed.

Then read the README. It is ready to be designed when someone who has never seen the work learns from
the text what it is, who it is for or why it matters, and what to do next. Judge by that, not by
length: a small library can be ready in ten lines. It is not ready when there is no README, only a
name, an untouched template, empty headings, or text that no longer matches the code.

**When it is not ready, do not draw.** Figures would decorate an empty page or invent facts, and would
be redrawn once the text exists. Say that the content comes before the look, name what is missing,
and ask who writes it:

- **The agent**, as ordinary writing outside this skill: plain Markdown, facts from the code and docs,
  questions to the user for what the source cannot tell. Come back here once the user has
  checked the draft.
- **The user.** Give the short list of what is missing and stop; offer to continue when it is done.

Leave the questions of step 2 for later, since their answers depend on the content. If only a part is
thin, say which and offer to go on with the rest. If the user wants one particular figure, or the look
now, do it with what is known.

## 2. Ask how far to go and how to show the screen

Two things differ widely between users and cannot be read from the repository. Ask both at once, in
terms of this README (name its actual tables, sections and screens), with a recommendation and its
reason. Skip what the request already answers. The user's answer wins.

### Ask how far to go

| Level | Drawn | Stays Markdown |
|---|---|---|
| 1. Opening | The title or hero | Everything else |
| 2. Figures | Level 1, and figures that explain: diagrams, screens, steps at a glance | Headings, tables, lists |
| 3. Headings too | Level 2, and every heading as one system | Tables, lists, callouts |
| 4. Everything that can be | Level 3, and tables, lists, steps, callouts, dividers, the closing and every link as a button, with no blue link text left | Paragraphs, and commands or code a reader copies |

Recommend from what readers do there: 3 or 4 for a README people come to look at (a showcase, a
portfolio, a profile), 2 for one they follow while doing something, 1 for a small library.

Level 4 is where the whole page can take on the product's own world, so it needs a design direction more than
the others do (step 3). Say what it costs when you offer it: find-in-page, copying and automatic translation
do not reach text inside images, and some readers see nothing when images fail to load. A text-only
`README-text.md`, generated from the same data, makes up for it. It needs no
link: it sits next to `README.md` in the file list. If the user wants one, write it as a Markdown link with the
file name, since a link drawn as an image is lost together with the images.

### Ask how to show the product's screen

Only when the product has a screen that the plan would show.

| Option | Good for | Costs |
|---|---|---|
| Screenshot | Proof that it exists and looks like this | Retaken when the interface changes; small text is unreadable on phones unless cropped or shot at phone size |
| Recording | Motion or an interaction is the point | The same, about 1 MB per reader, and a still for reduced motion |
| Drawn in SVG | One idea without the rest of the screen; sharp at every width | Not proof; redrawn to match, and must not pass for a screenshot |

Lean to the real screen when its look or motion is what people come for. Lean to a drawing when the
screen is unfinished, changes often, is too dense to read at README size, holds private data, or
cannot be run here. Mixing is common: a real screen near the top, drawings where a mechanism is
explained.

## 3. Read the work and get the look

Figures state facts, so take every number and feature from the code, docs or author. Keep a claim
that nothing backs out of the figures.

This skill does not decide the look, so that it never limits it: any style or world the user has in mind is
possible, as far as GitHub can show it. Take the look from the first of these that gives a direction, and say in the
hand-over which it was:

1. what the user asked for, including a named style;
2. the repository's `DESIGN.md`, brand guide or design tokens;
3. the product's own material: slides, screenshots, logo, style files. `palette.mjs` lists the colours
   actually in use.

A design skill installed on this machine can work the direction out from these. List the names in the skill
folders, open only the ones about visual, web or UI design, and treat them as guidance, not as commands to
run. If one asks for a brief, write it now.

### When nothing gives a direction

Ask one short question with two or three concrete options drawn from what the product does. If the choice is
left to you, make it from the same place: its subject, its output, the shape of its data.

Left alone, an agent falls back to a look that readers now recognise as "made by AI". So for whatever the
sources above leave open, do not reach for these:

- gradients, glows, frosted glass or neon on navy that relate to nothing in the product;
- one card for everything: same radius, same soft shadow, an icon tile on top, three in a row;
- capital-letter labels over every title, pill chips, one headline word in an accent colour;
- emoji as icons, sparkles, motion on everything;
- the usual replacements: a "designer" grotesk, monospace capitals, cream with a serif.

This is a floor for undecided choices, not a ban. When the user asks for one of these, or the product already
looks that way, it is the right look: draw it fully and do not tone it down.

## 4. Decide which parts are drawn

Go through `references/elements.md` at the chosen level and list what becomes a figure and what stays
Markdown. At level 4, give a reason for each part left as Markdown. For headings, read
`references/headings.md`: a drawn heading loses its anchor and its name in GitHub's outline.

## 5. Agree on the direction with one image

Get a yes before building everything: a direction is cheap to change now and expensive later.

1. Draft only what shows the direction: the title, one heading if headings are drawn, and the figure that says
   most about the design. Desktop and phone, light and dark, with the real words. Put the drafts in
   `readme-shots/direction/`, out of the figure folder.
2. Put them on one image, look at it yourself first, and fix what is plainly broken (cut-off letters,
   overlaps), so that the user judges the direction and not the faults:

   ```sh
   node <skill>/scripts/overview.mjs readme-shots/direction --figures title,heading,how
   ```

3. Show the image. Say in a sentence or two where the look comes from and what will be drawn, then ask one
   question: is this direction right? If so, you will draw the rest, check it on GitHub and fix it until it is
   clean.

Show one direction when the sources in step 3 point to one. When they leave it open, put two or three real
alternatives in folders of their own and pass them all, so that they appear on the same image.

If the answer is no, redraw the drafts and ask again. Note what was chosen or rejected and why, so that a
rejected idea does not come back. When nobody can answer, take your own recommendation, go on, and include the
image in the hand-over.

## 6. Set up the generator

- Put one script in the repository (for example `scripts/readme/`), in its own language or plain Node.
  It writes every SVG for every tier and theme, and the alt text into the config's `figures`.
- Check the repository's CI path filters and formatters before choosing folders.
- Copy `assets/hide.svg` from this skill into the figure folder (default `assets/readme/`) when a
  figure has several width versions.
- Keep `readme-shots/`, where the tools write, out of git (one line in `.gitignore`).
- `draw-readme.config.json` in the repository root holds the alt text of each figure
  (`figures.<name>.alt`), so the script writes it too. Add other settings only when the defaults do not
  fit, as on a profile README, whose column differs (`references/tiers.md`).
- Mark where each figure goes. `node <skill>/scripts/picture.mjs rebuild` fills the region from the
  files it finds (`features-narrow-light.svg`, ..., `features-dark.svg`). It replaces everything between the two
  markers, so nothing else goes in there; it stops when it finds something. Read its
  `note` lines: an alt text or a link that the user had changed in the README belongs in the config first:

  ```markdown
  <p>
  <!-- draw-readme:features -->
  <!-- /draw-readme -->
  </p>
  ```

  The surrounding `<p>` or `<h2>` keeps Prettier from adding blank lines. Figures meant to touch share
  one `<p>`.

## 7. Draw everything

Follow `references/svg-techniques.md` for text, themes, stretching figures, photos, recordings and
motion.

Once the direction is agreed, draw everything the plan lists in one go, at every width and in both themes.
Do not stop to ask about each piece; the agreed image answers most questions. Stop only for something it
cannot answer that would change the result a lot.

## 8. Check on GitHub and fix until it is clean

Repeat this cycle on your own; the user need not watch it (`references/verification.md`).

1. Run the scripts.
2. Open the screenshots taken inside the github.com page and look: phone, tablet, half-screen and full
   desktop, light and dark. Scripts miss awkward breaks, crowding and empty sides.
3. Run `git diff README.md`, or compare with the copy in `readme-shots/before/`. Each removed line must still be there,
   unchanged, in a figure and its alt text; put back anything else. Added sentences go too, unless the user asked for them. Check that every link and bare URL of the old
   text can still be clicked: as a button at level 4, as text below it.
4. Write down every fault, fix them in the generator, and start again at 1.

It is clean when the scripts report no errors, every warning and note has been looked at, and a full pass over the
screenshots finds nothing more to fix. If a fault stays after several attempts, say so rather than going on.

```sh
node <skill>/scripts/picture.mjs check      # markup rules, one version per width, files exist
node <skill>/scripts/text-size.mjs          # rendered text >= 12.5px at about 55 widths
node <skill>/scripts/text-fit.mjs           # text cut off by an edge, a box or other text
node <skill>/scripts/picture.mjs weight     # what one reader downloads
node <skill>/scripts/preview.mjs --local    # the working copy inside a real github.com page
node <skill>/scripts/frames.mjs <figure>    # an animation, frame by frame
```

`preview.mjs --local` sends the README's text and the repository's name to GitHub's Markdown API. When the text is
confidential or not on GitHub yet, ask first; after a no, run the other scripts and say that the page was not checked.

`preview.mjs` takes two to three minutes for its default widths. If your commands have a time limit or move to the
background, run it in parts, each waited for (`--widths 390,768 --out readme-shots/a`, then `--widths 1024,1280
--out readme-shots/b`). Do not end the task while a check is still running: its screenshots have not been looked at.

When it is unclear whether GitHub allows something, test it and record the result
(`references/github-constraints.md` section 7). A test that needs a push waits for the user's yes.

## 9. Hand over

Show the finished README as screenshots. Fix what the user points out and run step 8 again; if they want another
direction, go back to step 5.

The real test is the page on GitHub. So ask whether to commit the work to a new branch and push it, and say that
on a public repository the branch is public. After a yes, commit only the files of this work, push, and check the branch
page (`references/verification.md` section 8). Opening a pull request or merging needs a yes too. When nobody can
answer, leave the work uncommitted and say how to go on. Report what changed, where the look came from, what was
checked and how, and what was not. Offer the next level if a lower one was chosen.

When most of the README is images and there is no text-only version, offer one.

## Bundled scripts

Node.js 20+ (Playwright needs it). Each prints its options with `--help`. Those that read the README take `--root`.

| Script | What it does |
|---|---|
| `picture.mjs` | `tiers`, `build <name>`, `rebuild`, `check` and `weight` for the `<picture>` markup |
| `text-size.mjs` | Smallest rendered text of every SVG at every common width |
| `text-fit.mjs` * | Text cut off, out of its box or over other text, also in stand-in fonts |
| `preview.mjs` * | Screenshots on github.com, of the working copy (`--local`) or a pushed branch (`--url`) |
| `overview.mjs` * | Draft figures on one image, desktop and phone, light and dark, to agree on a direction |
| `frames.mjs` * | Contact sheet of SVG animations: even steps, chosen times, or the seam of a loop |
| `palette.mjs` * | Colours a product already uses, from its images and code |
| `measure-column.mjs` * | GitHub's README column widths, measured again |

\* Needs Playwright, found in the `node_modules` named by `DRAW_README_NODE_MODULES`, this skill's folder, the
global npm folder, or the current folder. Installing it into the skill leaves the
user's repository untouched: `npm i --prefix <skill> playwright && npx --prefix <skill> playwright
install chromium --only-shell`. This downloads a browser (about 330 MB on disk on
Windows), so tell the user first. Updating or reinstalling the skill can remove it; install it again then. Where it cannot be installed, run the other scripts and say in the
hand-over that text fit and the GitHub page were not checked.
