<h1><a id="github-readme-svg"></a>
<!-- github-readme-svg:title -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-narrow-dark.svg"><img src="assets/readme/title-narrow-light.svg" align="absbottom" alt="github-readme-svg"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-compact-dark.svg"><img src="assets/readme/title-compact-light.svg" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-mid-dark.svg"><img src="assets/readme/title-mid-light.svg" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-dark.svg"><img src="assets/readme/title-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h1>

English | [日本語](README.ja.md)

An agent skill for building **READMEs out of SVG that show correctly on GitHub**, repository and
profile READMEs alike. It is the mechanism, not a style: what GitHub really does to images, how to
serve the right version for every width and theme, and tools that check the result inside a real
github.com page. What your README looks like is up to you, your product and your design skills.

It does not write the README for you either. When there is little content yet, it says so before
drawing anything and asks who should write that first: you, or the agent as a separate step.

The figures are SVGs generated from code and shown in the right version for every theme and
screen width. Commands and code stay as copyable Markdown text.

<h2><a id="every-width"></a>
<!-- github-readme-svg:h-before -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-before-dark.svg"><img src="assets/readme/h-before-light.svg" width="100%" height="36" align="absbottom" alt="Every width and theme"></picture>
<!-- /github-readme-svg -->
</h2>

The author's GitHub profile README, as github.com shows it at four column widths. Each figure
is drawn again for its width rather than shrunk, and each has a light and a dark version; the
page shows the one that fits the reader.

<!-- github-readme-svg:widths -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-narrow-dark.svg"><img src="assets/readme/widths-narrow-light.svg" width="100%" align="absbottom" alt="The author's GitHub profile README as github.com shows it at four column widths - 846, 618, 438 and 308 px - each in light and dark. The title, the links and the portfolio card are redrawn for each width rather than shrunk, and the works switch from two columns to one."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-compact-dark.svg"><img src="assets/readme/widths-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-mid-dark.svg"><img src="assets/readme/widths-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-dark.svg"><img src="assets/readme/widths-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->

<h2><a id="what-github-allows"></a>
<!-- github-readme-svg:h-gives -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-gives-dark.svg"><img src="assets/readme/h-gives-light.svg" width="100%" height="36" align="absbottom" alt="What GitHub allows"></picture>
<!-- /github-readme-svg -->
</h2>

What a README's SVG can and cannot do on GitHub, as checked on the rendered page. GitHub changes,
so each row has the date it was last seen (\* marks a result inferred from how `<img>` works,
not observed); how to re-check each one is in
[`references/github-constraints.md`](skills/github-readme-svg/references/github-constraints.md).

| Tried | On GitHub | Seen |
|---|---|---|
| CSS animation and SMIL timing inside an SVG | Run. Off-screen images pause until scrolled into view | 2026-11 |
| `:hover`, clicks and links inside an SVG | Nothing reacts. The SVG is an `<img>`, and GitHub wraps it in a link to the file | 2026-12-17 * |
| `<svg>` written in the Markdown | Removed | 2026-12-17 |
| Web fonts and linked images inside an SVG | Blocked (`default-src 'none'`). Embed them as Base64 | 2026-12-17 |
| `<picture>` with a dark `<source>` | Works. For readers who fixed their theme, GitHub rewrites any `media` that mentions the colour scheme, so width and theme go in separate `<source>`s | 2026-11-22 |
| `<picture>` inside `<summary>` | Toggles the section, and the theme swap still works. A bare `<img>` there opens the image instead | 2026-12-17 |
| `<details open>`, `<details name>` | Kept. `name` gets a prefix, but only one section stays open | 2026-12-17 |
| `loading`, `style`, `class` on images | Stripped. README images cannot be lazy-loaded | 2026-12-17 |
| `align="absbottom"` on `<img>` | Kept. Figures stack without a gap | 2026-12-17 |
| Gradient-filled text in an SVG | Blurry on iOS Safari. Draw it as paths | 2026-11 |

<h2><a id="how-a-session-goes"></a>
<!-- github-readme-svg:h-rounds -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-rounds-dark.svg"><img src="assets/readme/h-rounds-light.svg" width="100%" height="36" align="absbottom" alt="How a session goes"></picture>
<!-- /github-readme-svg -->
</h2>

You decide twice, early: how much to draw, and whether the direction on one overview image is right.
After your go-ahead the agent draws everything, checks it inside a real github.com page and fixes
what it finds, again and again until it is clean.

<!-- github-readme-svg:rounds -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-narrow-dark.svg"><img src="assets/readme/rounds-narrow-light.svg" width="100%" align="absbottom" alt="1. Read (text, code, screens), 2. Ask (how far to draw), 3. Direction (one image, your go-ahead), 4. Draw (every width, both themes), 5. Check (inside a github.com page), 6. Fix (every fault that was found). Steps 4 to 6 repeat until the README is clean."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-compact-dark.svg"><img src="assets/readme/rounds-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-mid-dark.svg"><img src="assets/readme/rounds-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-dark.svg"><img src="assets/readme/rounds-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->

<h2><a id="fixed-and-yours"></a>
<!-- github-readme-svg:h-fixed -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-fixed-dark.svg"><img src="assets/readme/h-fixed-light.svg" width="100%" height="36" align="absbottom" alt="Fixed, and yours"></picture>
<!-- /github-readme-svg -->
</h2>

| Fixed by the skill | Left to you, your DESIGN.md and design skills |
|---|---|
| `<picture>` markup that GitHub does not break: width and theme in separate `<source>`s, a 0×0 `hide.svg` for unused versions | Concept, tone and what the reader should feel |
| Width tiers by GitHub's **column** width (default 4: <400 / 400-554 / 555-808 / 809+ px, up to 6; each figure uses only as many as it needs) for repository and profile pages | Content, section order, required sections |
| Never fill a figure with the page colour (panels are drawn per theme), GitHub's font stack for body-size text, text ≥ 12.5px at every width | Theme colour system, display type, surfaces, motif, components |
| Nothing lost: alt text with the content, copyable commands, working links, reduced motion respected | Layout, motion and characters - whether and how much |
| SVG first; photos and fonts embedded; recordings as WebP pieces beside vector text | Design direction: your request, your DESIGN.md or the product's own material. Only what these leave open is kept from looking like a template |
| Generated from code, checked at ~55 widths in both themes | Extra pages: design notes, text-only README |

<h2><a id="install"></a>
<!-- github-readme-svg:h-install -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-install-dark.svg"><img src="assets/readme/h-install-light.svg" width="100%" height="36" align="absbottom" alt="Install"></picture>
<!-- /github-readme-svg -->
</h2>

With the [skills CLI](https://github.com/vercel-labs/skills) (Claude Code, Codex, Cursor and other agents):

```sh
npx skills add Soki0909/github-readme-svg
```

Or copy `skills/github-readme-svg/` into your agent's skills folder (for Claude Code:
`~/.claude/skills/github-readme-svg/` or `.claude/skills/github-readme-svg/` in a project).

Then ask, for example: "Design the look of this repository's README", "Draw a title figure for this README", "Redesign my GitHub
profile README", or "The README figures look wrong on phones in dark mode - fix them."

<h2><a id="bundled-tools"></a>
<!-- github-readme-svg:h-tools -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-tools-dark.svg"><img src="assets/readme/h-tools-light.svg" width="100%" height="36" align="absbottom" alt="Bundled tools"></picture>
<!-- /github-readme-svg -->
</h2>

Node.js 18+. Screenshot tools need Playwright; install it into the skill so your repository
stays untouched (`npm i --prefix <skill folder> playwright && npx --prefix <skill folder> playwright install chromium`).
`preview.mjs --local` also needs a logged-in `gh`, and works for private repositories too.

| Script | Purpose |
|---|---|
| `picture.mjs` | Show what each tier covers; write `<picture>` markup for a figure from its files; rebuild marked regions in the README; lint any README's images, list figure files nothing uses, and show what one reader downloads |
| `text-size.mjs` | Smallest rendered text of every figure at every common width |
| `text-fit.mjs` | Text cut off by its figure, running out of its box or over other text, in several fonts |
| `preview.mjs` | Screenshots of the README inside a real github.com page (working copy or pushed branch), light and dark, many widths; flags broken, doubled and overflowing images |
| `overview.mjs` | Draft figures on one image, desktop and phone, light and dark, to agree on a direction |
| `frames.mjs` | Contact sheet of SVG animations: even steps, chosen times, or the seam of a loop |
| `palette.mjs` | Colours a product already uses, from its slides, screenshots, logo and code, with a swatch sheet |
| `measure-column.mjs` | Re-measure GitHub's README column widths if GitHub's layout changes |

```sh
node skills/github-readme-svg/scripts/picture.mjs tiers --root path/to/repo
node skills/github-readme-svg/scripts/picture.mjs check --root path/to/repo
```

<h2><a id="contents"></a>
<!-- github-readme-svg:h-contents -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-contents-dark.svg"><img src="assets/readme/h-contents-light.svg" width="100%" height="36" align="absbottom" alt="Contents"></picture>
<!-- /github-readme-svg -->
</h2>

```
skills/github-readme-svg/
├── SKILL.md                      rules that always hold, first questions, steps
├── references/
│   ├── principles.md             what must hold, with reasons
│   ├── github-constraints.md     what GitHub does to README images; column widths
│   ├── tiers.md                  width tiers and github-readme-svg.config.json
│   ├── elements.md               every part of a README that can be drawn
│   ├── headings.md               what GitHub keeps for drawn headings; ways to build them
│   ├── svg-techniques.md         text, themes, fluid figures, embedding, motion
│   └── verification.md           how to verify, step by step
├── scripts/                      the tools above
└── assets/hide.svg
```

The method was distilled from several READMEs built this way (a hackathon product page, a
portfolio, a profile README) and generalised; their look is not part of the skill. This README
was made with the skill; its generator is [`scripts/readme/build.mjs`](scripts/readme/build.mjs)
and the design notes are in [`docs/readme-design.md`](docs/readme-design.md).

<h2><a id="license"></a>
<!-- github-readme-svg:h-license -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-license-dark.svg"><img src="assets/readme/h-license-light.svg" width="100%" height="36" align="absbottom" alt="License"></picture>
<!-- /github-readme-svg -->
</h2>

[MIT](LICENSE)
