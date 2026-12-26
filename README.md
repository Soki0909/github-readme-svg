<h1><a id="github-readme-svg"></a>
<!-- github-readme-svg:title -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-narrow-dark.svg"><img src="assets/readme/title-narrow-light.svg" width="100%" align="absbottom" alt="github-readme-svg. A sample README changes from text only to pixel art, woodblock print, blueprint, pop and art deco, one after another. Its parts are arranged differently on a desktop and a phone."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-compact-dark.svg"><img src="assets/readme/title-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-mid-dark.svg"><img src="assets/readme/title-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-dark.svg"><img src="assets/readme/title-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h1>

<p>
<!-- github-readme-svg:b-lang -->
<a href="README.ja.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/b-lang-dark.svg"><img src="assets/readme/b-lang-light.svg" align="absbottom" alt="日本語"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:b-text -->
<a href="README-text.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/b-text-dark.svg"><img src="assets/readme/b-text-light.svg" align="absbottom" alt="Text-only version"></picture></a>
<!-- /github-readme-svg -->
</p>

An agent skill that draws the figures of a GitHub README as SVG. It draws titles, headings, diagrams and animated illustrations separately for each screen width and theme, and checks them on a real GitHub page until they are right.

```sh
npx skills add Soki0909/github-readme-svg
```

<p>
<!-- github-readme-svg:widths -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-narrow-dark.svg"><img src="assets/readme/widths-narrow-light.svg" width="100%" align="absbottom" alt="The author's GitHub profile README as github.com shows it at four column widths - 846, 618, 438 and 308 px - each in light and dark. The title, the links and the portfolio card are redrawn for each width rather than shrunk."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-compact-dark.svg"><img src="assets/readme/widths-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-mid-dark.svg"><img src="assets/readme/widths-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-dark.svg"><img src="assets/readme/widths-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

The author's profile README as GitHub shows it. The figures are not scaled down to fit: each width gets a version drawn for it.

<p>
<!-- github-readme-svg:toc-usage -->
<a href="#usage"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-usage-narrow-dark.svg"><img src="assets/readme/toc-usage-narrow-light.svg" width="49%" align="absbottom" alt="Usage"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:toc-problems -->
<a href="#problems"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-problems-narrow-dark.svg"><img src="assets/readme/toc-problems-narrow-light.svg" width="49%" align="absbottom" alt="Problems"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:toc-flow -->
<a href="#flow"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-flow-narrow-dark.svg"><img src="assets/readme/toc-flow-narrow-light.svg" width="49%" align="absbottom" alt="How it works"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:toc-design -->
<a href="#design"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-design-narrow-dark.svg"><img src="assets/readme/toc-design-narrow-light.svg" width="49%" align="absbottom" alt="Design, text"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:toc-github -->
<a href="#github"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-github-narrow-dark.svg"><img src="assets/readme/toc-github-narrow-light.svg" width="49%" align="absbottom" alt="What works"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:toc-needs -->
<a href="#needs"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-needs-narrow-dark.svg"><img src="assets/readme/toc-needs-narrow-light.svg" width="49%" align="absbottom" alt="Requirements"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:toc-not-for -->
<a href="#not-for"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-not-for-narrow-dark.svg"><img src="assets/readme/toc-not-for-narrow-light.svg" width="49%" align="absbottom" alt="Not for"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:toc-license -->
<a href="#license"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/toc-license-narrow-dark.svg"><img src="assets/readme/toc-license-narrow-light.svg" width="49%" align="absbottom" alt="License"></picture></a>
<!-- /github-readme-svg -->
</p>

<h2><a id="usage"></a>
<!-- github-readme-svg:h-usage -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-usage-narrow-dark.svg"><img src="assets/readme/h-usage-narrow-light.svg" width="100%" align="absbottom" alt="Usage"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-usage-compact-dark.svg"><img src="assets/readme/h-usage-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-usage-mid-dark.svg"><img src="assets/readme/h-usage-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-usage-dark.svg"><img src="assets/readme/h-usage-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

Once it is installed, ask your agent in your own words.

<p>
<!-- github-readme-svg:usage -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/usage-narrow-dark.svg"><img src="assets/readme/usage-narrow-light.svg" width="100%" align="absbottom" alt="Example requests and what comes out: 1. A whole README, 2. A flow diagram, 3. A profile, 4. A figure repaired"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/usage-compact-dark.svg"><img src="assets/readme/usage-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/usage-mid-dark.svg"><img src="assets/readme/usage-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/usage-dark.svg"><img src="assets/readme/usage-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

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

<h2><a id="problems"></a>
<!-- github-readme-svg:h-problems -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-problems-narrow-dark.svg"><img src="assets/readme/h-problems-narrow-light.svg" width="100%" align="absbottom" alt="Common problems, and what the skill does"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-problems-compact-dark.svg"><img src="assets/readme/h-problems-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-problems-mid-dark.svg"><img src="assets/readme/h-problems-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-problems-dark.svg"><img src="assets/readme/h-problems-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

<p>
<!-- github-readme-svg:problems -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/problems-narrow-dark.svg"><img src="assets/readme/problems-narrow-light.svg" width="100%" align="absbottom" alt="1. A figure made for desktops shrinks, and its text is unreadable on phones: Draws the figure for each column width and keeps text at 12.5px or more at all of them. 2. Text and lines disappear into the background in dark mode: Draws light and dark versions separately. 3. &lt;picture&gt; is set up, yet desktops show the phone version: Writes &lt;picture&gt; in a form that GitHub does not rewrite. 4. Photos and fonts that show locally are missing on GitHub: Embeds photos and fonts in the SVG. 5. Text runs out of its box on another machine: Checks for cut-off and overlapping text in several fonts. 6. Commands can no longer be copied once they are drawn: Keeps commands and code in Markdown, and gives each figure alt text with its content."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/problems-compact-dark.svg"><img src="assets/readme/problems-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/problems-mid-dark.svg"><img src="assets/readme/problems-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/problems-dark.svg"><img src="assets/readme/problems-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

<h2><a id="flow"></a>
<!-- github-readme-svg:h-flow -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-flow-narrow-dark.svg"><img src="assets/readme/h-flow-narrow-light.svg" width="100%" align="absbottom" alt="How it works"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-flow-compact-dark.svg"><img src="assets/readme/h-flow-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-flow-mid-dark.svg"><img src="assets/readme/h-flow-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-flow-dark.svg"><img src="assets/readme/h-flow-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

<p>
<!-- github-readme-svg:flow -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/flow-narrow-dark.svg"><img src="assets/readme/flow-narrow-light.svg" width="100%" align="absbottom" alt="1. Read: text, code, screens. 2. Ask: how much to draw. 3. Direction: shown on one image. 4. Draw: every width, both themes. 5. Check: inside a GitHub page. 6. Fix: every fault found. Steps 4 to 6 repeat until nothing is left to fix."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/flow-compact-dark.svg"><img src="assets/readme/flow-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/flow-mid-dark.svg"><img src="assets/readme/flow-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/flow-dark.svg"><img src="assets/readme/flow-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

There are two main things for you to decide.

1. **How much to draw.** Choose one of the four levels below. Paragraphs and commands stay in Markdown at every level.

2. **The design direction.** You see drafts for desktop and phone, light and dark, on one image.

<p>
<!-- github-readme-svg:levels -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/levels-narrow-dark.svg"><img src="assets/readme/levels-narrow-light.svg" width="100%" align="absbottom" alt="1. Opening: The title. 2. Figures: Level 1, plus diagrams, screens and steps. 3. Headings too: Level 2, plus every heading. 4. Everything: Level 3, plus tables, lists, link buttons and so on."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/levels-compact-dark.svg"><img src="assets/readme/levels-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/levels-mid-dark.svg"><img src="assets/readme/levels-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/levels-dark.svg"><img src="assets/readme/levels-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

<p>
<!-- github-readme-svg:direction -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/direction-narrow-dark.svg"><img src="assets/readme/direction-narrow-light.svg" width="100%" align="absbottom" alt="An example of the image used to agree on a direction: the sample README for desktop and phone, in light and dark, side by side."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/direction-compact-dark.svg"><img src="assets/readme/direction-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/direction-mid-dark.svg"><img src="assets/readme/direction-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/direction-dark.svg"><img src="assets/readme/direction-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

Once the direction is settled, the agent draws the remaining figures, takes screenshots of them inside a GitHub page and fixes the faults it finds. It repeats this until there is nothing left to fix.

<h2><a id="design"></a>
<!-- github-readme-svg:h-design -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-design-narrow-dark.svg"><img src="assets/readme/h-design-narrow-light.svg" width="100%" align="absbottom" alt="Design and text"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-design-compact-dark.svg"><img src="assets/readme/h-design-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-design-mid-dark.svg"><img src="assets/readme/h-design-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-design-dark.svg"><img src="assets/readme/h-design-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

This skill takes care of showing figures correctly on GitHub. It has no house style.

<p>
<!-- github-readme-svg:design -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/design-narrow-dark.svg"><img src="assets/readme/design-narrow-light.svg" width="100%" align="absbottom" alt="Design: Comes from your request, the repository's DESIGN.md, or the product's screens and logo. If a design skill is installed, the agent refers to it as well. When there is nothing to go on, it suggests options and asks. Text: Has to be written first. When the content is thin, the agent says so before drawing and asks who will write it."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/design-compact-dark.svg"><img src="assets/readme/design-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/design-mid-dark.svg"><img src="assets/readme/design-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/design-dark.svg"><img src="assets/readme/design-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

<h2><a id="github"></a>
<!-- github-readme-svg:h-github -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-github-narrow-dark.svg"><img src="assets/readme/h-github-narrow-light.svg" width="100%" align="absbottom" alt="What works in a GitHub README"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-github-compact-dark.svg"><img src="assets/readme/h-github-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-github-mid-dark.svg"><img src="assets/readme/h-github-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-github-dark.svg"><img src="assets/readme/h-github-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

A README loads its SVGs as images, so they do not behave as they would on a web page. These are the main points.

<p>
<!-- github-readme-svg:github -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/github-narrow-dark.svg"><img src="assets/readme/github-narrow-light.svg" width="100%" align="absbottom" alt="CSS animation inside an SVG: Runs (Checked: 2026-11). Hover inside an SVG: No reaction (Checked: 2026-12). External fonts and images inside an SVG: Not loaded (Checked: 2026-12). A drawn heading that opens and closes a section: Works with &lt;details&gt; and &lt;picture&gt; together (Checked: 2026-12). &lt;svg&gt; written directly in the Markdown: Removed (Checked: 2026-12)."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/github-compact-dark.svg"><img src="assets/readme/github-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/github-mid-dark.svg"><img src="assets/readme/github-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/github-dark.svg"><img src="assets/readme/github-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

<p>
<!-- github-readme-svg:b-facts -->
<a href="skills/github-readme-svg/references/github-constraints.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/b-facts-dark.svg"><img src="assets/readme/b-facts-light.svg" align="absbottom" alt="See all the results"></picture></a>
<!-- /github-readme-svg -->
</p>

<h2><a id="needs"></a>
<!-- github-readme-svg:h-needs -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-needs-narrow-dark.svg"><img src="assets/readme/h-needs-narrow-light.svg" width="100%" align="absbottom" alt="Requirements"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-needs-compact-dark.svg"><img src="assets/readme/h-needs-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-needs-mid-dark.svg"><img src="assets/readme/h-needs-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-needs-dark.svg"><img src="assets/readme/h-needs-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

<p>
<!-- github-readme-svg:needs -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/needs-narrow-dark.svg"><img src="assets/readme/needs-narrow-light.svg" width="100%" align="absbottom" alt="An agent that supports Agent Skills: Tested with Claude Code. Node.js 18 or later: Generating and checking figures. Playwright: Checking for cut-off text and taking screenshots. GitHub CLI (gh), logged in: Checking a README on a GitHub page before you push it."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/needs-compact-dark.svg"><img src="assets/readme/needs-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/needs-mid-dark.svg"><img src="assets/readme/needs-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/needs-dark.svg"><img src="assets/readme/needs-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

Playwright can be installed in the skill's own folder, so nothing is added to your repository.

<h2><a id="not-for"></a>
<!-- github-readme-svg:h-not-for -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-not-for-narrow-dark.svg"><img src="assets/readme/h-not-for-narrow-light.svg" width="100%" align="absbottom" alt="What it is not for"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-not-for-compact-dark.svg"><img src="assets/readme/h-not-for-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-not-for-mid-dark.svg"><img src="assets/readme/h-not-for-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-not-for-dark.svg"><img src="assets/readme/h-not-for-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

<p>
<!-- github-readme-svg:not-for -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/not-for-narrow-dark.svg"><img src="assets/readme/not-for-narrow-light.svg" width="100%" align="absbottom" alt="Writing or tidying the text of a README, Adding badges, Making figures for sites other than GitHub"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/not-for-compact-dark.svg"><img src="assets/readme/not-for-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/not-for-mid-dark.svg"><img src="assets/readme/not-for-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/not-for-dark.svg"><img src="assets/readme/not-for-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

Text inside figures is also out of reach of find-in-page, copying and automatic translation. For a README made mostly of figures, the agent offers to add a text-only version.

<h2><a id="license"></a>
<!-- github-readme-svg:h-license -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-license-narrow-dark.svg"><img src="assets/readme/h-license-narrow-light.svg" width="100%" align="absbottom" alt="License"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-license-compact-dark.svg"><img src="assets/readme/h-license-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-license-mid-dark.svg"><img src="assets/readme/h-license-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/h-license-dark.svg"><img src="assets/readme/h-license-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h2>

The figures in this README were made with this skill.

<p>
<!-- github-readme-svg:b-mit -->
<a href="LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/b-mit-dark.svg"><img src="assets/readme/b-mit-light.svg" align="absbottom" alt="Full MIT License"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:b-notes -->
<a href="docs/readme-design.md"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/b-notes-dark.svg"><img src="assets/readme/b-notes-light.svg" align="absbottom" alt="How this README is made"></picture></a>
<!-- /github-readme-svg -->
<!-- github-readme-svg:b-tools -->
<a href="skills/github-readme-svg/SKILL.md#bundled-scripts"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/b-tools-dark.svg"><img src="assets/readme/b-tools-light.svg" align="absbottom" alt="The bundled tools"></picture></a>
<!-- /github-readme-svg -->
</p>

"sprout" is a made-up sample for this README. Its content stays the same; only the look changes.

<p>
<!-- github-readme-svg:closing -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/closing-narrow-dark.svg"><img src="assets/readme/closing-narrow-light.svg" width="100%" align="absbottom" alt="The sample README in its six looks: text only, pixel art, woodblock print, blueprint, pop and art deco. The content is the same in all of them."></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/closing-compact-dark.svg"><img src="assets/readme/closing-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/closing-mid-dark.svg"><img src="assets/readme/closing-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/closing-dark.svg"><img src="assets/readme/closing-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>
