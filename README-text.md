# github-readme-svg

[Version with figures](README.md) | [日本語](README-text.ja.md)

An agent skill that makes the figures for a GitHub README as SVG.

Your agent draws titles, headings, diagrams and animated illustrations, and puts them into the README. So that they read well on phones and in dark mode, each figure is drawn for every screen width and theme, then checked on a real GitHub page.

```sh
npx skills add Soki0909/github-readme-svg
```

## Usage

Once the skill is installed, ask your agent like this.

**Design a whole README**: Makes everything together, from the title to headings, figures and buttons.

```text
Make this README look like a landing page
```

**Turn a process into a figure**: Puts a flow that is explained in text into one figure.

```text
Turn the processing flow into a figure for the README. It should be readable on phones too
```

**Rebuild a profile**: Carries the colours and feel of your portfolio site over to the README.

```text
Redesign my profile README to match my portfolio site
```

**Repair existing figures**: Redraws figures that are hard to read on phones or in dark mode.

```text
The README figures are unreadable on phones in dark mode. Fix them
```

You can ask for a single figure or for a whole README.

## What it can do

A GitHub README is written in Markdown, which gives you no control over the colour, size or position of text. To add design to a README, you put that part in as an image.

This skill makes those images as SVG. An SVG stays sharp at any size and can be animated. Paragraphs and commands stay in Markdown, so readers can copy commands as before, however many figures you add.

These are the kinds of things it can draw.

- **Titles**: show the name and introduction large
- **Headings**: give each section a picture and colour
- **Diagrams**: show a flow or a structure
- **Screens**: put screenshots in a frame
- **Tables**: make comparisons and links clear
- **Animation**: make figures and characters move

### Common problems, and what the skill does

A single image pasted into a README can break, depending on the reader's screen and settings. These are the usual cases, and what the skill does about each.

| What often happens to README figures | What the skill does |
|---|---|
| A figure made for desktops shrinks, and its text is unreadable on phones | Draws the figure for each column width and keeps text at 12.5px or more at all of them |
| Text and lines disappear into the background in dark mode | Draws light and dark versions separately |
| `<picture>` is set up, yet desktops show the phone version | Writes `<picture>` in a form that GitHub does not rewrite |
| Photos and fonts that show locally are missing on GitHub | Embeds photos and fonts in the SVG |
| Text runs out of its box on another machine | Checks for cut-off and overlapping text in several fonts |
| Commands can no longer be copied once they are drawn | Keeps commands and code in Markdown, and gives each figure alt text with its content |

### Working the way GitHub does

GitHub shows an SVG in a README as one image, not as part of the web page. Motion and fonts therefore have to be added in a way that works there. The following have been confirmed on GitHub itself.

| To do this | Do it this way | Checked |
|---|---|---|
| Make a figure move | Write CSS animation inside the SVG | 2026-11 |
| Point something out | Add animation that plays by itself (hover effects do not work there) | 2026-12 |
| Use photos and your own fonts | Embed the files in the SVG | 2026-12 |
| Open and close a section from its heading | Use a `<picture>` as the heading of `<details>` | 2026-12 |
| Put an SVG in a README | Save it as a file and load it as an image | 2026-12 |

The other results, and how to check them again, are in [`github-constraints.md`](skills/github-readme-svg/references/github-constraints.md).

Find-in-page and automatic translation do not reach text inside figures. If you use many figures, we suggest keeping a text-only version alongside, as this README does.

## How it works

When you make a request, the agent works in this order.

1. **Read**: It reads the README, the code and the product's screens.
2. **Discuss**: It agrees with you on how much to draw.
3. **Set a direction**: It puts drafts on one image, and you settle the design direction.
4. **Draw**: It draws the figures for every width and theme.
5. **Check**: It looks at them on a GitHub page.
6. **Refine**: It refines whatever needs it, and repeats from step 4 until everything looks right.

Along the way, it checks two things with you.

**How much to draw.** You choose one of four levels. Paragraphs and commands stay in Markdown at every level.

| Level | What is drawn |
|---|---|
| 1. Opening | The title |
| 2. Figures | Level 1, plus diagrams, screens and steps |
| 3. Headings too | Level 2, plus every heading |
| 4. Everything | Level 3, plus tables, lists, link buttons and so on |

**What it should look like.** Before drawing everything, the agent shows you drafts on one image. You see how they look on desktop and phone, in light and dark, before it goes on to the rest.

## It keeps your design and your text

This skill does not make up a design or text of its own. It turns the text you already have into figures, in keeping with your product.

- **The design follows your product**: Colours and feel come from the product's screens and logo, or the repository's `DESIGN.md`. When there is nothing to follow, the agent suggests a few options and draws once you have chosen.
- **The text is the text you wrote**: Figures are made from what the README says. When an explanation is missing, the agent does not fill it in by itself: it tells you what is missing and asks who will write it.

## Requirements

|  | What it is for |
|---|---|
| An agent that supports Agent Skills | Tested with Claude Code. |
| Node.js 18 or later | Used to make the figures and to check them. |
| Playwright | Used to check for cut-off text and to take screenshots. |
| GitHub CLI (`gh`), logged in | Used to see your README on a GitHub page before you push it. |

Playwright can be installed in the skill's own folder, so nothing is added to the repository you work on.

## Better done another way

This skill is for making README figures. For the following, we suggest other ways.

- **Writing the README text**: Ask your agent directly, without the skill.
- **Adding badges**: Services such as Shields.io make them for you.
- **Making figures for a website**: HTML and CSS can go straight into the site.

## License

[MIT](LICENSE)

The figures in the [version with figures](README.md) were made with this skill. How they are made is described in [`docs/readme-design.md`](docs/readme-design.md), and the bundled tools are listed in [`SKILL.md`](skills/github-readme-svg/SKILL.md#bundled-scripts).
