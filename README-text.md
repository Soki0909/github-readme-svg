# draw-readme

[README.md](README.md) | [日本語](README-text.ja.md)

An agent skill for giving your GitHub README the look you have in mind.

What it looks like is up to you: the skill has no style of its own. Describe the feel you want, and your agent draws titles, headings, diagrams and animated illustrations as SVG and puts them into the README. How good the result looks depends on the agent you use and the material you give it.

The skill's job is to help keep that look from breaking. So that figures read well on phones and in dark mode, each one is drawn for every screen width and theme, then checked on a real GitHub page.

```sh
npx skills add Soki0909/draw-readme
```

## How the look and the text are decided

You decide the look. Any style or world is fine, as long as GitHub can display it. Tell your agent about the feel you want, sites you like, your product's screens or its logo. The more specific your wishes and material are, the more the README will feel like your own work.

The text comes from what your README already says.

- **The look you ask for**: Figures follow the style and feel you describe. Without a request, colours and feel come from the product's screens and logo, or the repository's `DESIGN.md`. With neither, the agent suggests a few options and draws once you have chosen.
- **Text based on your README**: Figures are made from what the README says. When an explanation is missing, the agent does not fill it in by itself: it tells you what is missing and asks who will write it.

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

### Every screen width, light and dark

People read a README on phones and desktops, in light mode and dark mode. A GitHub README can switch images to suit the reader's screen width and theme.

This skill makes use of that. By default it draws each figure eight times, for four widths in both light and dark. Readers automatically see the one that suits their screen.

To keep that many versions displaying correctly, the skill comes with its own tools for putting figures into the README and checking them.

- **Switching**: Sets up the README to show each width and theme its own figure
- **Text size**: Checks that text shows at 12.5px or more, from phones to desktops
- **Text fit**: Checks in several fonts that text stays inside its box
- **On GitHub**: Takes screenshots on a GitHub page, at each width and in both themes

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

### What works on GitHub, and what does not

When GitHub displays a Markdown file, some features work and others do not. Animation in an SVG plays, for example, but hover effects do nothing.

The skill includes rules based on what has been tested on GitHub itself. It follows them, and makes figures only with features that work there.

| Feature | Works? | How the skill does it | Checked |
|---|---|---|---|
| Animation inside an SVG | Yes | Used to make figures and illustrations move | 2026-12 |
| Hover effects | No | Replaced with animation that plays by itself | 2026-12 |
| Files loaded from inside an SVG | No | Photos and fonts are embedded in the SVG | 2026-12 |
| Headings that open and close | Yes | A figure is used as the heading of `<details>` | 2026-12 |
| SVG written in the Markdown | No | Saved as a file and loaded as an image | 2026-12 |

All the rules, and how to check them again, are in [`github-constraints.md`](skills/draw-readme/references/github-constraints.md).

Find-in-page and automatic translation do not reach text inside figures. If you use many figures, we suggest adding a file that puts their content into plain Markdown, like `README-text.md` here.

## Usage

Once the skill is installed, tell your agent what you want, like this.

**Design a whole README**: Makes everything together, from the title to headings, figures and buttons.

```text
Make this README look like a landing page
```

```text
Make this README feel like the screen of a pixel art game
```

**Turn a process into a figure**: Puts a flow that is explained in text into one figure.

```text
Turn the processing flow into a figure for the README. It should be readable on phones too
```

**Rebuild a GitHub Overview**: Matches the README on your profile page to the colours and feel of your own site.

```text
Redesign the README on my GitHub Overview to match my portfolio site
```

**Repair existing figures**: Redraws figures that are hard to read on phones or in dark mode.

```text
The README figures are unreadable on phones in dark mode. Fix them
```

You can ask for a single figure or for a whole README.

## How it works

When you make a request, the agent works in this order.

1. **Read**: It reads the README, the code and the product's screens.
2. **Discuss**: It agrees with you on how much to draw.
3. **Set a direction**: It puts drafts on one image, and you settle the design direction.
4. **Draw**: It draws the figures for every width and theme.
5. **Check**: It looks at them on a GitHub page.
6. **Refine**: It refines whatever needs it, and repeats from step 4 until everything looks right.

Along the way, it checks two things with you.

**How much to draw**: you choose one of four levels. Paragraphs and commands stay in Markdown at every level.

| Level | What is drawn |
|---|---|
| 1. Opening | The title |
| 2. Figures | Level 1, plus diagrams, screens and steps |
| 3. Headings too | Level 2, plus every heading |
| 4. Everything | Level 3, plus tables, lists, link buttons and so on |

**The design direction**: before drawing everything, the agent shows you drafts on one image. You see how they look on desktop and phone, in light and dark, before it goes on to the rest.

## Requirements

|  | What it is for |
|---|---|
| An agent that supports Agent Skills | Tested with Claude Code, Codex and Antigravity. |
| Node.js 20 or later | Used to make the figures and to check them. |
| Playwright | Used to check for cut-off text and to take screenshots. |
| GitHub CLI (`gh`) | Used to see your README on a GitHub page. Log in, and you can check as often as you like. |

Playwright can be installed in the skill's own folder, so nothing is added to the repository you work on.

## Tasks better done another way

This skill is for making README figures. For the following, we suggest other ways.

- **Writing the README text**: Ask your agent directly, without the skill.
- **Adding badges**: Services such as Shields.io make them for you.
- **Making figures for a website**: HTML and CSS can go straight into the site.

## License

[MIT](LICENSE)

The figures in [`README.md`](README.md) were made with this skill. How they are made is described in [`docs/readme-design.md`](docs/readme-design.md), and the bundled tools are listed in [`SKILL.md`](skills/draw-readme/SKILL.md#bundled-scripts).
