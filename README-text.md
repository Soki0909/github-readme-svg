# github-readme-svg

[Version with figures](README.md) | [日本語](README-text.ja.md)

An agent skill that draws the figures of a GitHub README as SVG. Titles, headings, diagrams and animated illustrations are drawn for each screen width, in light and dark, and checked on a real GitHub page as the work goes on.

```sh
npx skills add Soki0909/github-readme-svg
```

When the screen width changes, the README switches to the figures drawn for that width.

## Usage

Once the skill is installed, ask your agent like this.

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
Make the README figures easy to read on phones in dark mode
```

You can ask for a single figure or for the whole README.

## How it keeps figures clear

| What you get | How |
|---|---|
| Text is easy to read on phones | Each figure is drawn for every column width, with text shown at 12.5px or more. |
| Figures are clear in dark mode | Light and dark versions are drawn to suit each background. |
| Every screen gets the right version | `<picture>` is written in a form that switches correctly on GitHub. |
| Photos and fonts arrive intact | They are embedded in the SVG, so GitHub shows them too. |
| Text fits its box | Figures are tested in several fonts for cut-off and overlapping text. |
| Commands are ready to copy | Commands and code stay in Markdown. Every figure has alt text that says what it shows. |

## How it works

1. **Read** the text, code and screens.
2. **Discuss** how much to draw.
3. **Set a direction** from drafts on one image.
4. **Draw** for every width, in light and dark.
5. **Check** the result on a GitHub page.
6. **Refine** whatever needs it. Steps 4 to 6 repeat until it all looks right.

Along the way, the agent asks you about two things.

1. **How much to draw.** Choose one of four levels.

   | Level | What is drawn |
   |---|---|
   | 1. Opening | The title |
   | 2. Figures | Level 1, plus diagrams, screens and steps |
   | 3. Headings too | Level 2, plus every heading |
   | 4. Everything | Level 3, plus tables, lists, link buttons and so on. Paragraphs and commands stay in Markdown |

2. **The design direction.** You can look over drafts for desktop and phone, light and dark, on one image.

Once the direction is settled, the agent draws the remaining figures. It takes screenshots of them on a GitHub page and refines them until everything looks right.

## Design and text

This skill takes care of showing figures correctly on GitHub. The design is yours to choose, to suit what you are making.

- **Design**: Comes from your request, the repository's `DESIGN.md`, or the product's screens and logo. If you have a design skill installed, the agent uses that too. When there is little to go on, it suggests options and talks them over with you.
- **Text**: Figures are drawn from finished text. When more content would help, the agent tells you before drawing and asks who will write it.

## What you can do in a GitHub README

GitHub shows the SVGs in a README as images. These are ways of working that suit that.

| To do this | Do it this way | Checked |
|---|---|---|
| Make a figure move | Write CSS animation inside the SVG | 2026-11 |
| Draw attention to something | Use animation that plays by itself, in place of hover | 2026-12 |
| Use photos and your own fonts | Embed them in the SVG | 2026-12 |
| Open and close a section from its heading | Combine `<details>` with `<picture>` | 2026-12 |
| Put an SVG in a README | Save it as a file and load it as an image | 2026-12 |

The other results, and how to check them again, are in [`github-constraints.md`](skills/github-readme-svg/references/github-constraints.md).

## Requirements

|  | What it is for |
|---|---|
| An agent that supports Agent Skills | Tested with Claude Code. |
| Node.js 18 or later | Generates and checks the figures. |
| Playwright | Checks that text fits, and takes screenshots. |
| GitHub CLI (`gh`), logged in | Shows your README on a GitHub page before you push it. |

Playwright can be installed in the skill's own folder, so your repository stays as it is.

## Where other tools fit better

- **Writing the README text**: Your usual agent can do this directly.
- **Adding badges**: Services such as Shields.io are handy.
- **Figures for a website**: HTML and CSS let you match the site.

Find-in-page, copying and automatic translation work on Markdown text. For a README made mostly of figures, the agent offers to add a text-only version.

## License

[MIT](LICENSE)

The figures in the [version with figures](README.md) were made with this skill. How they are generated is described in [`docs/readme-design.md`](docs/readme-design.md), and the bundled tools are listed in [`SKILL.md`](skills/github-readme-svg/SKILL.md#bundled-scripts).
