// Writes README.md and README.ja.md (with figures) and README-text.md and README-text.ja.md (text only)
// from one manuscript, so the four cannot drift apart. The words inside figures come from content.mjs.
import { writeFileSync } from "node:fs";
import { C, HEADS, SUBS, TOC } from "./content.mjs";

const T = {
  ja: {
    intro: ["GitHub の README を、思い描いたとおりの見た目にするエージェントスキルです。", "見た目はあなたが決めます。ランディングページ風でも、ドット絵のゲーム画面風でもかまいません。作りたい雰囲気を伝えると、エージェントがタイトル、見出し、仕組みの図、動くイラストを SVG で描き、README に組み込みます。", "スマホでもダークモードでも、その見た目を崩しません。図は画面の幅とテーマごとに描き、実際の GitHub のページで表示を確認します。"],
    beta: "試験公開中です。動作は Windows で確認しています。不具合や感想は Issue で教えてください。",
    issue: "[Issue を書く](https://github.com/Soki0909/draw-readme/issues/new/choose)",
    widths: "これは作者の GitHub の Overview で、このスキルのもとになった README です。PC とスマホ、ライトとダークのそれぞれに合わせた図が表示されます。",
    examples: "次は、作者が個人で開発している2つのアプリの README を、スマホで上からスクロールした様子です。見出しも図も、アプリごとの雰囲気に合わせて描いています。",
    usage: "スキルを入れたら、エージェントに次のように頼みます。",
    usageEnd: "図を1枚だけ頼むこともできます。",
    can: ["GitHub の README では文字の色や大きさ、配置を自由に決められません。デザインを加えるには、その部分を画像にします。", "このスキルはその画像を SVG で作ります。SVG は拡大してもぼやけず、アニメーションも付けられます。文章とコマンドは Markdown のまま残すので、コマンドはこれまでどおりコピーできます。", "図にできるのは次のようなものです。"],
    screens: ["README はスマホでも PC でも、ライトモードでもダークモードでも読まれます。そこで、1つの図を、基本は4種類の幅とライト・ダークの8枚に描き分けます。見る人には、自分の画面に合った1枚が自動で表示されます。"],
    checks: "README への組み込みと検査には、スキルに入っている専用のツールを使います。",
    problems: "図を1枚貼っただけでは、見る人の画面や設定によって表示が崩れることがあります。よくある例と、このスキルの対応をまとめました。",
    problemsHead: ["README の図でよくあること", "このスキルの対応"],
    github: "GitHub の README には使える機能と使えない機能があります。たとえば、SVG に付けたアニメーションは動きますが、マウスを重ねたときの動きは使えません。\n\n図は、実際の GitHub で確かめたルールに沿って、使える機能だけで作ります。",
    facts: ["すべてのルールと確かめ方は、[`github-constraints.md`](skills/draw-readme/references/github-constraints.md) にあります。"],
    search: "図の中の文字はページ内検索や自動翻訳の対象になりません。図を多く使うなら、この README の `README-text.ja.md` のように、図の内容を文章にしたファイルも用意するのがおすすめです。",
    flow: "エージェントは次の順番で作業します。",
    flowText: ["README の文章、コード、製品の画面を見ます。", "どこまで図にするかを、あなたと決めます。", "下描きを1枚の画像にまとめ、デザインの方向を選んでもらいます。", "画面の幅とテーマごとに図を作ります。", "GitHub のページに当てはめて、表示を見ます。", "気になる所を直し、きれいに表示されるまで 4 から繰り返します。"],
    ask: "次の2つはあなたに決めてもらいます。",
    level: "**図にする範囲**：次の4段階から選びます。どの段階でも、文章とコマンドは Markdown のまま残します。",
    levelHead: ["段階", "図にするもの"],
    direction: "**デザインの方向**：すべての図を描く前に、下描きを1枚の画像で見せます。PC とスマホ、ライトとダークでの見え方を確認してから、残りの図に進みます。",
    design: "GitHub で表示できるものなら、どんな画風や世界観でも選べます。作りたい雰囲気、好きなサイト、製品の画面、ロゴなどを、エージェントに伝えてください。\n\n仕上がりは、使うエージェントと渡す素材で決まります。希望や素材が具体的なほど、その作品らしい README になります。",
    needsHead: ["", "用途"],
    needs: "Playwright はスキルのフォルダーに入れられるので、作業するリポジトリには何も追加されません。",
    elsewhere: "このスキルは README の図を作るためのものです。次の作業には、ほかの方法をおすすめします。",
    made: "この README の図も、このスキルで作りました。",
    madeText: "[`README.ja.md`](README.ja.md) の図は、このスキルで作りました。作り方は [`docs/readme-design.md`](docs/readme-design.md)、同梱のツールの一覧は [`SKILL.md`](skills/draw-readme/SKILL.md#bundled-scripts) にあります。",
    sprout: "この README に出てくる「sprout」は、説明のために作った架空の見本です。内容は変えず、図のデザインだけを変えています。",
    prompts: [["この README をランディングページのような見た目にして", "この README を、ドット絵のゲーム画面のような世界観にして"], "処理の流れを README の図にして。スマホでも読めるように", "GitHub の Overview に出る README を、ポートフォリオサイトの雰囲気に合わせて作り直して", "README の図がスマホのダークモードで読めないので直して"],
    links: "[README.ja.md](README.ja.md) | [English](README-text.md)",
    colon: "：",
  },
  en: {
    intro: ["An agent skill that gives your GitHub README the look you have in mind.", "You decide the look. It can be a landing page or the screen of a pixel art game. Describe the feel you want, and your agent draws titles, headings, diagrams and animated illustrations as SVG and puts them into the README.", "That look holds up on phones and in dark mode. Each figure is drawn for every screen width and theme, then checked on a real GitHub page."],
    beta: "This is a public beta, tested on Windows. Please open an issue for problems and feedback.",
    issue: "[Open an issue](https://github.com/Soki0909/draw-readme/issues/new/choose)",
    widths: "This is the author's GitHub Overview, the README this skill grew out of. It shows figures drawn for desktop and phone, in light and dark.",
    examples: "Next are the READMEs of two apps the author develops, scrolling from the top on a phone. The headings and figures are drawn to match each app.",
    usage: "Once the skill is installed, ask your agent like this.",
    usageEnd: "You can also ask for a single figure.",
    can: ["A GitHub README gives you no control over the colour, size or position of text. To add design, you turn that part into an image.", "This skill makes those images as SVG, which stays sharp at any size and can be animated. Paragraphs and commands stay in Markdown, so readers can copy commands as before.", "These are the kinds of things it can draw."],
    screens: ["People read a README on phones and desktops, in light mode and dark mode. So each figure is drawn eight times by default, for four widths in both light and dark. Readers automatically see the one that suits their screen."],
    checks: "The skill comes with its own tools for putting figures into the README and checking them.",
    problems: "A single image pasted into a README can break, depending on the reader's screen and settings. These are the usual cases, and what the skill does about each.",
    problemsHead: ["What often happens to README figures", "What the skill does"],
    github: "Some features work in a GitHub README and others do not. Animation in an SVG plays, for example, but hover effects do nothing.\n\nFigures follow rules tested on GitHub itself, and use only features that work there.",
    facts: ["All the rules, and how to check them again, are in [`github-constraints.md`](skills/draw-readme/references/github-constraints.md)."],
    search: "Find-in-page and automatic translation do not reach text inside figures. If you use many figures, we suggest adding a file that puts their content into plain Markdown, like `README-text.md` here.",
    flow: "The agent works in this order.",
    flowText: ["It reads the README, the code and the product's screens.", "It agrees with you on how much to draw.", "It puts drafts on one image, and you choose the design direction.", "It draws the figures for every width and theme.", "It looks at them on a GitHub page.", "It refines whatever needs it, and repeats from step 4 until everything looks right."],
    ask: "Two things are yours to decide.",
    level: "**How much to draw**: you choose one of four levels. Paragraphs and commands stay in Markdown at every level.",
    levelHead: ["Level", "What is drawn"],
    direction: "**The design direction**: before drawing everything, the agent shows you drafts on one image. You see how they look on desktop and phone, in light and dark, before it goes on to the rest.",
    design: "Choose any style or world that GitHub can display. Tell your agent about the feel you want, sites you like, your product's screens or its logo.\n\nThe result depends on the agent you use and the material you give it. The more specific your wishes and material are, the more the README will feel like your own work.",
    needsHead: ["", "What it is for"],
    needs: "Playwright can be installed in the skill's own folder, so nothing is added to the repository you work on.",
    elsewhere: "This skill is for making README figures. For the following, we suggest other ways.",
    made: "The figures in this README were made with this skill too.",
    madeText: "The figures in [`README.md`](README.md) were made with this skill. How they are made is described in [`docs/readme-design.md`](docs/readme-design.md), and the bundled tools are listed in [`SKILL.md`](skills/draw-readme/SKILL.md#bundled-scripts).",
    sprout: "The \"sprout\" in this README is a made-up sample used for explanation. Its content never changes; only the design of the figures does.",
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
    const mark = (n) => `<!-- draw-readme:${p}${n} -->\n<!-- /draw-readme -->`, say = (...s) => out.push(...s);
    const fig = (...n) => say(`<p>\n${n.map(mark).join("\n")}\n</p>`), either = (n, text) => (drawn ? fig(n) : say(text));
    const head = (h) => { const k = SUBS.includes(h) ? 3 : 2; say(drawn ? `<h${k}><a id="${h}"></a>\n${mark(`h-${h}`)}\n</h${k}>` : `${"#".repeat(k)} ${c.heads[HEADS.indexOf(h)]}`); };
    const list = (rows) => rows.map(([a, b]) => `- **${a}**${t.colon}${code(b)}`).join("\n");
    if (drawn) { say(`<h1><a id="draw-readme"></a>\n${mark("title")}\n</h1>`); fig("b-lang"); } else say("# draw-readme", t.links);
    say(...t.intro, "```sh\nnpx skills add Soki0909/draw-readme\n```", t.beta);
    if (drawn) fig("b-issue"); else say(t.issue);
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
