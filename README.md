# github-readme-svg

English | [日本語](README.ja.md)

An agent skill that draws the figures of a GitHub README as SVG. It draws titles, headings, diagrams and animated illustrations separately for each screen width and theme, and checks them on a real GitHub page until they are right.

```sh
npx skills add Soki0909/github-readme-svg
```

<p>
<!-- github-readme-svg:widths -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-narrow-dark.svg"><img src="assets/readme/widths-narrow-light.svg" width="100%" align="absbottom" alt="The author's GitHub profile README as github.com shows it at four column widths - 846, 618, 438 and 308 px - each in light and dark. The title, the links and the portfolio card are redrawn for each width rather than shrunk, and the works switch from two columns to one."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-compact-dark.svg"><img src="assets/readme/widths-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-mid-dark.svg"><img src="assets/readme/widths-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-dark.svg"><img src="assets/readme/widths-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

The author's profile README as GitHub shows it. The figures are not scaled down to fit: each width gets a version drawn for it.

## Usage

Once it is installed, ask your agent in your own words.

```text
Make this README look like a landing page
```

```text
Turn the processing flow into a figure for the README. It should be readable on phones too
```

```text
Redesign my profile README to match my portfolio site
```

```text
The README figures are unreadable on phones in dark mode. Fix them
```

You can ask for a single figure or for the whole README.

## Common problems, and what the skill does

| What often happens to README figures | What the skill does |
|---|---|
| A figure made for desktops shrinks, and its text is unreadable on phones | Draws the figure for each column width and keeps text at 12.5px or more at all of them |
| Text and lines disappear into the background in dark mode | Draws light and dark versions separately |
| `<picture>` is set up, yet desktops show the phone version | Writes `<picture>` in a form that GitHub does not rewrite |
| Photos and fonts that show locally are missing on GitHub | Embeds photos and fonts in the SVG |
| Text runs out of its box on another machine | Checks for cut-off and overlapping text in several fonts |
| Commands can no longer be copied once they are drawn | Keeps commands and code in Markdown, and gives each figure alt text with its content |

## How it works

<p>
<!-- github-readme-svg:rounds -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-narrow-dark.svg"><img src="assets/readme/rounds-narrow-light.svg" width="100%" align="absbottom" alt="1. Read (text, code, screens), 2. Ask (how far to draw), 3. Direction (one image, your go-ahead), 4. Draw (every width, both themes), 5. Check (inside a github.com page), 6. Fix (every fault that was found). Steps 4 to 6 repeat until the README is clean."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-compact-dark.svg"><img src="assets/readme/rounds-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-mid-dark.svg"><img src="assets/readme/rounds-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/rounds-dark.svg"><img src="assets/readme/rounds-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

There are two main things for you to decide.

1. **How much to draw.** Choose one of four levels.

   | Level | What is drawn |
   |---|---|
   | 1. Opening | The title |
   | 2. Figures | Level 1, plus diagrams, screens and steps |
   | 3. Headings too | Level 2, plus every heading |
   | 4. Everything | Level 3, plus tables, lists, link buttons and so on. Paragraphs and commands stay in Markdown |

2. **The design direction.** You see drafts for desktop and phone, light and dark, on one image.

Once the direction is settled, the agent draws the remaining figures, takes screenshots of them inside a GitHub page and fixes the faults it finds. It repeats this until there is nothing left to fix.

## Design and text

This skill takes care of showing figures correctly on GitHub. It has no house style.

- **Design** comes from your request, the repository's `DESIGN.md`, or the product's screens and logo. If a design skill is installed, the agent refers to it as well. When there is nothing to go on, it suggests options and asks.
- **Text** has to be written first. When the content is thin, the agent says so before drawing and asks who will write it.

## What works in a GitHub README

A README loads its SVGs as images, so they do not behave as they would on a web page. These are the main points.

| Tried | Result | Checked |
|---|---|---|
| CSS animation inside an SVG | Runs | 2026-11 |
| Hover inside an SVG | No reaction | 2026-12 |
| External fonts and images inside an SVG | Not loaded | 2026-12 |
| A drawn heading that opens and closes a section | Works with `<details>` and `<picture>` together | 2026-12 |
| `<svg>` written directly in the Markdown | Removed | 2026-12 |

The other results, and how to check them again, are in [`github-constraints.md`](skills/github-readme-svg/references/github-constraints.md).

## Requirements

| | Needed for |
|---|---|
| An agent that supports Agent Skills | Tested with Claude Code |
| Node.js 18 or later | Generating and checking figures |
| Playwright | Checking for cut-off text and taking screenshots |
| GitHub CLI (`gh`), logged in | Checking a README on a GitHub page before you push it |

Playwright can be installed in the skill's own folder, so nothing is added to your repository.

## What it is not for

- Writing or tidying the text of a README
- Adding badges
- Making figures for sites other than GitHub

Text inside figures is also out of reach of find-in-page, copying and automatic translation. For a README made mostly of figures, the agent offers to add a text-only version.

## License

[MIT](LICENSE)

The figures in this README were made with this skill. How they are generated is described in [`docs/readme-design.md`](docs/readme-design.md), and the bundled tools are listed in [`SKILL.md`](skills/github-readme-svg/SKILL.md#bundled-scripts).
