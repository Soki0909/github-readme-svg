// Writes README.md and README.ja.md (with figures) and README-text.md and README-text.ja.md (text only)
// from one manuscript, so the four cannot drift apart. The words inside figures come from content.mjs.
import { writeFileSync } from "node:fs";
import { C, HEADS, SUBS, TOC } from "./content.mjs";

const T = {
  ja: {
    intro: ["GitHub の README を、思い描いたとおりの見た目にするためのエージェントスキルです。", "どんな見た目にするかは、あなたが決めます。このスキルに決まった画風はありません。作りたい雰囲気を伝えると、エージェントがタイトルや見出し、仕組みの図、動くイラストを SVG で描き、README に組み込みます。仕上がりは、使うエージェントと渡す素材によって変わります。", "スキルの役割は、その見た目が崩れないように支えることです。スマホでもダークモードでも読みやすいように、図は画面の幅とテーマごとに描き、実際の GitHub のページで表示を確認します。"],
    widths: "これは、作者の GitHub の Overview です。このスキルのもとになった README で、PC とスマホ、ライトとダークのそれぞれに合わせた図が表示されます。",
    examples: "ほかの実用例として、作者が個人で開発している2つのアプリの README も紹介します。スマホで開いたページを、上からスクロールした様子です。見出しも図も、アプリごとの雰囲気に合わせて描いています。",
    usage: "スキルを入れたら、やりたいことに合わせて、以下のようにエージェントに頼みます。",
    usageEnd: "図を1枚だけ頼むことも、README 全体を頼むこともできます。",
    can: ["GitHub の README は Markdown で書くため、文字の色や大きさ、配置を自由に決めることができません。デザインを加えたいときは、その部分を画像にして載せる必要があります。", "このスキルは、その画像を SVG で作ります。SVG は拡大してもぼやけず、アニメーションも付けられます。文章とコマンドは Markdown のまま残すので、図を増やしても、コマンドはこれまでどおりコピーできます。", "図にできるのは、次のようなものです。"],
    screens: ["README は、スマホでも PC でも、ライトモードでもダークモードでも読まれます。GitHub の README では、見る人の画面の幅とテーマに合わせて、表示する画像を切り替えられます。", "このスキルは、その仕組みを使います。1つの図を、基本は4種類の幅とライト・ダークの組み合わせで、8枚に描き分けます。見る人には、その中から自分の画面に合った1枚が自動で表示されます。"],
    checks: "枚数が増えても正しく表示されるように、README への組み込みと検査には、スキルに入っている専用のツールを使います。",
    problems: "図を1枚貼っただけでは、見る人の画面や設定によって表示が崩れることがあります。よくある例と、このスキルでの対応をまとめました。",
    problemsHead: ["README の図でよくあること", "このスキルの対応"],
    github: "GitHub が Markdown ファイルを表示するときには、使える機能と使えない機能があります。たとえば、SVG に付けたアニメーションは動きますが、マウスを重ねたときの動きは使えません。\n\nこのスキルには、実際の GitHub で確かめた結果がルールとして入っています。図は、そのルールに沿って、GitHub で使える機能だけで作ります。",
    facts: ["すべてのルールと確かめ方は、[`github-constraints.md`](skills/draw-readme/references/github-constraints.md) にまとめています。"],
    search: "図の中の文字は、ページ内検索や自動翻訳の対象になりません。図を多く使う場合は、この README の `README-text.ja.md` のように、図の内容を文章にしたファイルも用意することをおすすめします。",
    flow: "頼まれたエージェントは、次の順番で作業します。",
    flowText: ["README の文章、コード、製品の画面を見ます。", "どこまで図にするかを、あなたと相談して決めます。", "下描きを1枚の画像にまとめ、デザインの方向を決めてもらいます。", "画面の幅とテーマごとに図を作ります。", "GitHub のページに当てはめて、表示を見ます。", "気になる所を直します。きれいに表示されるまで、4 から繰り返します。"],
    ask: "途中で、次の2つをあなたに確認します。",
    level: "**図にする範囲**：次の4段階から選んでもらいます。どの段階でも、文章とコマンドは Markdown のまま残します。",
    levelHead: ["段階", "図にするもの"],
    direction: "**デザインの方向**：すべての図を描く前に、下描きを1枚の画像にまとめて見せます。PC とスマホ、ライトとダークでどう見えるかを確認してから、残りの図に進みます。",
    design: "見た目を決めるのは、あなたです。GitHub で表示できるものなら、どんな画風や世界観でもかまいません。作りたい雰囲気、好きなサイト、製品の画面、ロゴなどを、エージェントに伝えてください。希望や素材が具体的なほど、その作品らしい README になります。\n\n文章は、すでに README にあるものを使います。",
    needsHead: ["", "用途"],
    needs: "Playwright はスキルのフォルダーに入れられるので、作業するリポジトリには何も追加されません。",
    elsewhere: "このスキルは、README の図を作るためのものです。次の作業には、ほかの方法をおすすめします。",
    made: "この README の図も、このスキルで作りました。",
    madeText: "[`README.ja.md`](README.ja.md) の図は、このスキルで作りました。作り方は [`docs/readme-design.md`](docs/readme-design.md)、同梱のツールの一覧は [`SKILL.md`](skills/draw-readme/SKILL.md#bundled-scripts) にあります。",
    sprout: "この README に出てくる「sprout」は、説明のために作った架空の見本です。内容は同じまま、図のデザインだけを変えています。",
    prompts: [["この README をランディングページのような見た目にして", "この README を、ドット絵のゲーム画面のような世界観にして"], "処理の流れを README の図にして。スマホでも読めるように", "GitHub の Overview に出る README を、ポートフォリオサイトの雰囲気に合わせて作り直して", "README の図がスマホのダークモードで読めないので直して"],
    links: "[README.ja.md](README.ja.md) | [English](README-text.md)",
    colon: "：",
  },
  en: {
    intro: ["An agent skill for giving your GitHub README the look you have in mind.", "What it looks like is up to you: the skill has no style of its own. Describe the feel you want, and your agent draws titles, headings, diagrams and animated illustrations as SVG and puts them into the README. How good the result looks depends on the agent you use and the material you give it.", "The skill's job is to help keep that look from breaking. So that figures read well on phones and in dark mode, each one is drawn for every screen width and theme, then checked on a real GitHub page."],
    widths: "This is the author's GitHub Overview. This README is what the skill grew out of. It shows figures drawn for desktop and phone, in light and dark.",
    examples: "Here are two more READMEs in real use, from apps the author develops. Each page scrolls from the top, as it looks on a phone. The headings and figures are drawn to match each app.",
    usage: "Once the skill is installed, tell your agent what you want, like this.",
    usageEnd: "You can ask for a single figure or for a whole README.",
    can: ["A GitHub README is written in Markdown, which gives you no control over the colour, size or position of text. To add design to a README, you put that part in as an image.", "This skill makes those images as SVG. An SVG stays sharp at any size and can be animated. Paragraphs and commands stay in Markdown, so readers can copy commands as before, however many figures you add.", "These are the kinds of things it can draw."],
    screens: ["People read a README on phones and desktops, in light mode and dark mode. A GitHub README can switch images to suit the reader's screen width and theme.", "This skill makes use of that. By default it draws each figure eight times, for four widths in both light and dark. Readers automatically see the one that suits their screen."],
    checks: "To keep that many versions displaying correctly, the skill comes with its own tools for putting figures into the README and checking them.",
    problems: "A single image pasted into a README can break, depending on the reader's screen and settings. These are the usual cases, and what the skill does about each.",
    problemsHead: ["What often happens to README figures", "What the skill does"],
    github: "When GitHub displays a Markdown file, some features work and others do not. Animation in an SVG plays, for example, but hover effects do nothing.\n\nThe skill includes rules based on what has been tested on GitHub itself. It follows them, and makes figures only with features that work there.",
    facts: ["All the rules, and how to check them again, are in [`github-constraints.md`](skills/draw-readme/references/github-constraints.md)."],
    search: "Find-in-page and automatic translation do not reach text inside figures. If you use many figures, we suggest adding a file that puts their content into plain Markdown, like `README-text.md` here.",
    flow: "When you make a request, the agent works in this order.",
    flowText: ["It reads the README, the code and the product's screens.", "It agrees with you on how much to draw.", "It puts drafts on one image, and you settle the design direction.", "It draws the figures for every width and theme.", "It looks at them on a GitHub page.", "It refines whatever needs it, and repeats from step 4 until everything looks right."],
    ask: "Along the way, it checks two things with you.",
    level: "**How much to draw**: you choose one of four levels. Paragraphs and commands stay in Markdown at every level.",
    levelHead: ["Level", "What is drawn"],
    direction: "**The design direction**: before drawing everything, the agent shows you drafts on one image. You see how they look on desktop and phone, in light and dark, before it goes on to the rest.",
    design: "You decide the look. Any style or world is fine, as long as GitHub can display it. Tell your agent about the feel you want, sites you like, your product's screens or its logo. The more specific your wishes and material are, the more the README will feel like your own work.\n\nThe text comes from what your README already says.",
    needsHead: ["", "What it is for"],
    needs: "Playwright can be installed in the skill's own folder, so nothing is added to the repository you work on.",
    elsewhere: "This skill is for making README figures. For the following, we suggest other ways.",
    made: "The figures in this README were made with this skill too.",
    madeText: "The figures in [`README.md`](README.md) were made with this skill. How they are made is described in [`docs/readme-design.md`](docs/readme-design.md), and the bundled tools are listed in [`SKILL.md`](skills/draw-readme/SKILL.md#bundled-scripts).",
    sprout: "The \"sprout\" in this README is a made-up sample used for explanation. Its content stays the same; only the design of the figures changes.",
    prompts: [["Make this README look like a landing page", "Make this README feel like the screen of a pixel art game"], "Turn the processing flow into a figure for the README. It should be readable on phones too", "Redesign the README on my GitHub Overview to match my portfolio site", "The README figures are unreadable on phones in dark mode. Fix them"],
    links: "[README.md](README.md) | [日本語](README-text.ja.md)",
    colon: ": ",
  },
};

const code = (s) => s.replace(/<(\w+)>/g, "`<$1>`").replace(/DESIGN\.md/g, "`DESIGN.md`").replace(/([（(])gh([）)])/g, "$1`gh`$2");
const row = (...c) => `| ${c.map(code).join(" | ")} |`;
const table = (head, rows) => [row(...head), `|${"---|".repeat(head.length)}`, ...rows.map((r) => row(...r))].join("\n");

export function writePages(root) {
  for (const l of ["ja", "en"]) for (const drawn of [true, false]) {
    const t = T[l], c = C[l], p = l === "ja" ? "ja-" : "", out = [];
    const mark = (n) => `<!-- github-readme-svg:${p}${n} -->\n<!-- /github-readme-svg -->`, say = (...s) => out.push(...s);
    const fig = (...n) => say(`<p>\n${n.map(mark).join("\n")}\n</p>`), either = (n, text) => (drawn ? fig(n) : say(text));
    const head = (h) => { const k = SUBS.includes(h) ? 3 : 2; say(drawn ? `<h${k}><a id="${h}"></a>\n${mark(`h-${h}`)}\n</h${k}>` : `${"#".repeat(k)} ${c.heads[HEADS.indexOf(h)]}`); };
    const list = (rows) => rows.map(([a, b]) => `- **${a}**${t.colon}${code(b)}`).join("\n");
    if (drawn) { say(`<h1><a id="draw-readme"></a>\n${mark("title")}\n</h1>`); fig("b-lang"); } else say("# draw-readme", t.links);
    say(...t.intro, "```sh\nnpx skills add Soki0909/draw-readme\n```");
    if (drawn) { fig("widths"); say(t.widths); fig("b-overview"); say(t.examples); fig("examples"); fig("b-utatane", "b-shortcut"); fig(...TOC.map((h) => `toc-${h}`)); }
    head("design"); say(t.design); either("design", list(c.roles));
    head("can"); say(...t.can); either("can", list(c.can));
    head("screens"); say(...t.screens); if (drawn) fig("screens"); say(t.checks); either("checks", list(c.checks));
    head("problems"); say(t.problems); either("problems", table(t.problemsHead, c.bugs));
    head("github"); say(t.github); either("github", table(c.tried, c.github.map(([a, ok, b, w]) => [a, c.works[ok], b, w])));
    if (drawn) fig("b-facts"); else say(...t.facts);
    say(t.search);
    head("usage"); say(t.usage);
    t.prompts.forEach((s, i) => { if (drawn) fig(`use-${i + 1}`); else say(`**${c.usage[i][0]}**${t.colon}${c.usage[i][1]}`); for (const q of [s].flat()) say("```text\n" + q + "\n```"); });
    say(t.usageEnd);
    head("flow"); say(t.flow); either("flow", t.flowText.map((s, i) => `${i + 1}. **${c.flow[i][0]}**${t.colon}${s}`).join("\n"));
    say(t.ask, t.level); either("levels", table(t.levelHead, c.levels));
    say(t.direction); if (drawn) fig("direction");
    head("needs"); either("needs", table(t.needsHead, c.needs)); say(t.needs);
    head("elsewhere"); say(t.elsewhere); either("elsewhere", list(c.notfor));
    head("license");
    if (drawn) { say(t.made); fig("b-mit", "b-notes", "b-tools"); say(t.sprout); fig("closing"); } else say("[MIT](LICENSE)", t.madeText);
    writeFileSync(`${root}README${drawn ? "" : "-text"}${l === "ja" ? ".ja" : ""}.md`, out.join("\n\n") + "\n");
  }
}
