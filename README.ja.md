<h1><a id="github-readme-svg"></a>
<!-- github-readme-svg:title -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-narrow-dark.svg"><img src="assets/readme/title-narrow-light.svg" align="absbottom" alt="github-readme-svg"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-compact-dark.svg"><img src="assets/readme/title-compact-light.svg" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-mid-dark.svg"><img src="assets/readme/title-mid-light.svg" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/title-dark.svg"><img src="assets/readme/title-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</h1>

[English](README.md) | 日本語

SVG を使った README を、GitHub で正しく表示させるためのエージェント用スキルです。リポジトリとプロフィールの両方に使えます。提供するのは見た目の型ではなく、仕組みです。GitHub が画像をどう扱うかの知識、幅とテーマごとに正しい版を出す方法、本物の github.com のページで確かめる道具が入っています。どんな見た目にするかは、利用者、作品、デザイン系スキルが決めます。文章を書くスキルでもありません。README の中身がまだ薄いときは、図を描く前にそれを伝え、先に中身を誰が書くかを尋ねます。

図はコードで生成する SVG で、テーマと画面幅ごとに正しい版が表示されます。コマンドとコードは、コピーできる Markdown の文字のまま残します。

<h2><a id="every-width"></a>
<!-- github-readme-svg:ja-h-before -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-before-dark.svg"><img src="assets/readme/ja-h-before-light.svg" width="100%" height="36" align="absbottom" alt="全部の幅、両方のテーマ"></picture>
<!-- /github-readme-svg -->
</h2>

作者の GitHub プロフィールの README を、github.com の4つの本文欄の幅で表示したものです。図は幅ごとに描き直してあり、縮めてはいません。どの図にもライト版とダーク版があり、読み手の画面に合う版が表示されます。

<!-- github-readme-svg:ja-widths -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-narrow-dark.svg"><img src="assets/readme/widths-narrow-light.svg" width="100%" align="absbottom" alt="作者の GitHub プロフィールの README を、github.com の本文欄の幅 846、618、438、308px で、それぞれライトとダークで表示したもの。題名、リンク、ポートフォリオの案内は幅ごとに描き分けてあり、縮めてはいない。作品の欄は2列から1列に変わる。"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-compact-dark.svg"><img src="assets/readme/widths-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-mid-dark.svg"><img src="assets/readme/widths-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-dark.svg"><img src="assets/readme/widths-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->

<h2><a id="what-github-allows"></a>
<!-- github-readme-svg:ja-h-gives -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-gives-dark.svg"><img src="assets/readme/ja-h-gives-light.svg" width="100%" height="36" align="absbottom" alt="GitHub でできること"></picture>
<!-- /github-readme-svg -->
</h2>

GitHub の README で、SVG にできることとできないことを、表示されたページで確かめた結果です。GitHub は仕様が変わるので、各行に最後に確かめた日を書いています（\* は、実際に見たのではなく `<img>` の仕組みから推測した結果です）。それぞれの確かめ直し方は [`references/github-constraints.md`](skills/github-readme-svg/references/github-constraints.md) にあります。

| 試したこと | GitHub での結果 | 確認日 |
|---|---|---|
| SVG の中の CSS アニメーションと SMIL | 動く。画面の外にある画像は、スクロールして見えるまで止まっている | 2026-11 |
| SVG の中の `:hover`、クリック、リンク | 何も反応しない。SVG は `<img>` として読み込まれ、GitHub がファイルへのリンクで包む | 2026-12-17 * |
| Markdown にじかに書いた `<svg>` | 消される | 2026-12-17 |
| SVG の中の Web フォントと外部の画像 | 読み込めない（`default-src 'none'`）。Base64 で埋め込む | 2026-12-17 |
| ダーク用の `<source>` を入れた `<picture>` | 使える。テーマを固定した読み手には、配色の条件を含む `media` を GitHub が書き換えるので、幅とテーマは別の `<source>` に分ける | 2026-11-22 |
| `<summary>` の中の `<picture>` | 節を開閉できる。テーマの切り替えも効く。素の `<img>` を置くと、開閉せずに画像が開く | 2026-12-17 |
| `<details open>`、`<details name>` | 残る。`name` には接頭辞が付くが、1つだけ開く動きは保たれる | 2026-12-17 |
| 画像の `loading`、`style`、`class` | 消される。README の画像は遅延読み込みにできない | 2026-12-17 |
| `<img>` の `align="absbottom"` | 残る。図と図が隙間なく並ぶ | 2026-12-17 |
| SVG の中のグラデーションで塗った文字 | iOS の Safari でぼやける。パスにして描く | 2026-11 |

<h2><a id="how-a-session-goes"></a>
<!-- github-readme-svg:ja-h-rounds -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-rounds-dark.svg"><img src="assets/readme/ja-h-rounds-light.svg" width="100%" height="36" align="absbottom" alt="作業の進み方"></picture>
<!-- /github-readme-svg -->
</h2>

あなたが決めるのは、はじめの2回です。どこまで図にするかと、一覧画像で見せるデザインの方向でよいかを答えます。許可が出たら最後まで描き、本物の github.com のページにはめ込んで確かめ、きれいになるまで修正を繰り返します。

<!-- github-readme-svg:ja-rounds -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-narrow-dark.svg"><img src="assets/readme/ja-rounds-narrow-light.svg" width="100%" align="absbottom" alt="1. 読む (文章、コード、画面), 2. 聞く (どこまで図にするか), 3. 方向の確認 (一覧画像を見せて許可を取る), 4. 描く (全部の幅と両テーマで), 5. 確かめる (GitHub のページにはめ込んで), 6. 直す (見つけた崩れを全部)。4〜6 をきれいになるまで繰り返す。"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-compact-dark.svg"><img src="assets/readme/ja-rounds-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-mid-dark.svg"><img src="assets/readme/ja-rounds-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-dark.svg"><img src="assets/readme/ja-rounds-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->

<h2><a id="fixed-and-yours"></a>
<!-- github-readme-svg:ja-h-fixed -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-fixed-dark.svg"><img src="assets/readme/ja-h-fixed-light.svg" width="100%" height="36" align="absbottom" alt="決めることと任せること"></picture>
<!-- /github-readme-svg -->
</h2>

| スキルが決めること | 利用者、DESIGN.md、デザイン系スキルに任せること |
|---|---|
| GitHub に壊されない `<picture>` の書き方。幅とテーマを別の `<source>` に分け、使わない版は 0×0 の `hide.svg` に差し替える | コンセプト、トーン、読み手に何を感じてほしいか |
| GitHub の本文欄の幅で決める版（標準は4段階：400px 未満、400〜554px、555〜808px、809px 以上。最大6段階。図ごとに必要な数だけ使う）。リポジトリとプロフィールの両方のページに対応 | 内容、項目の順番、必須の項目 |
| 図をページの背景色で塗りつぶさない（パネルはテーマごとに描く）、本文の大きさの文字は GitHub と同じフォント指定、どの幅でも文字は 12.5px 以上 | テーマカラーの体系、見出し用の書体、パネル、モチーフ、部品の形 |
| 文字の README から何も失わない。内容を書いた代替テキスト、コピーできるコマンド、使えるリンク。「視差効果を減らす」の設定を尊重する | 配置、動き、キャラクターを使うか、どこまで使うか |
| SVG を基本にする。写真とフォントは埋め込む。録画は WebP の切り絵にして、文字はベクターのまま並べる | デザインの方向。依頼、DESIGN.md、作品の素材から決める。どれにも手がかりがない部分だけ、AI が作ったような定番の見た目を避ける |
| コードで生成し、両テーマ・約55通りの幅で確かめる | 追加の資料（デザインの説明、文字だけの README） |

<h2><a id="install"></a>
<!-- github-readme-svg:ja-h-install -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-install-dark.svg"><img src="assets/readme/ja-h-install-light.svg" width="100%" height="36" align="absbottom" alt="導入"></picture>
<!-- /github-readme-svg -->
</h2>

[skills CLI](https://github.com/vercel-labs/skills) を使う場合は、次のコマンドで入れます（Claude Code、Codex、Cursor などに対応）。

```sh
npx skills add Soki0909/github-readme-svg
```

または `skills/github-readme-svg/` をエージェントのスキルのフォルダーに置きます（Claude Code なら `~/.claude/skills/github-readme-svg/`、またはプロジェクトの `.claude/skills/github-readme-svg/`）。

あとは「このリポジトリの README の見た目を作り込みたい」「README のタイトルの図を1枚作って」「GitHub のプロフィールの README を刷新したい」「スマホのダークモードで README の図がおかしいので直して」のように頼みます。

<h2><a id="bundled-tools"></a>
<!-- github-readme-svg:ja-h-tools -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-tools-dark.svg"><img src="assets/readme/ja-h-tools-light.svg" width="100%" height="36" align="absbottom" alt="同梱の道具"></picture>
<!-- /github-readme-svg -->
</h2>

Node.js 18 以上が必要です。画面を撮る道具は Playwright も使います。リポジトリを変えないように、スキルのフォルダーに入れます（`npm i --prefix <スキルのフォルダー> playwright && npx --prefix <スキルのフォルダー> playwright install chromium`）。`preview.mjs --local` はログイン済みの `gh` も使い、非公開のリポジトリでも使えます。

| スクリプト | 役割 |
|---|---|
| `picture.mjs` | 各版がどの幅を受け持つかを表示する。図のファイルから `<picture>` を書き出す。README の印を付けた範囲を作り直す。どの README の `<picture>` も検査し、どこからも使われていない図のファイルも知らせる。読者1人が受け取る重さも出す |
| `text-size.mjs` | よく使われるすべての画面幅で、各図の文字が何 px で表示されるかを調べる |
| `text-fit.mjs` | 図の端で切れた文字、枠からはみ出した文字、重なった文字を、複数の書体で調べる |
| `preview.mjs` | 本物の github.com のページに README を入れて撮る（手元の作業中のものも、push したブランチも）。ライトとダーク、多くの幅で撮り、読み込めない画像、二重に出た画像、はみ出した画像を見つける |
| `overview.mjs` | 下描きの図を、PC とスマホ、ライトとダークで1枚の画像に並べ、デザインの方向を確認する |
| `frames.mjs` | SVG のアニメーションをコマごとに並べる。時刻の指定と、ループの継ぎ目の確認もできる |
| `palette.mjs` | 作品のスライド、画面写真、ロゴ、コードで使われている色を一覧にし、色見本を作る |
| `measure-column.mjs` | GitHub の見た目が変わったときに、README の本文欄の幅を測り直す |

```sh
node skills/github-readme-svg/scripts/picture.mjs tiers --root path/to/repo
node skills/github-readme-svg/scripts/picture.mjs check --root path/to/repo
```

<h2><a id="contents"></a>
<!-- github-readme-svg:ja-h-contents -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-contents-dark.svg"><img src="assets/readme/ja-h-contents-light.svg" width="100%" height="36" align="absbottom" alt="構成"></picture>
<!-- /github-readme-svg -->
</h2>

```
skills/github-readme-svg/
├── SKILL.md                      守る決まり、最初の質問、作業の手順
├── references/
│   ├── principles.md             必ず守ることと、その理由
│   ├── github-constraints.md     GitHub が README の画像に何をするか、本文欄の幅
│   ├── tiers.md                  画面幅の版と github-readme-svg.config.json
│   ├── elements.md               README の中で図にできる部分の一覧
│   ├── headings.md               図にした見出しで GitHub が保つもの、見出しの作り方
│   ├── svg-techniques.md         文字、テーマ、伸び縮みする図、埋め込み、動き
│   └── verification.md           確かめ方の手順
├── scripts/                      上の道具
└── assets/hide.svg
```

参考資料とスキルの指示は英語で書いています。エージェントは利用者の言葉で応答し、README はそのリポジトリの言語で書きます。

この作り方は、同じ方法で作った複数の README（ハッカソンの作品紹介、ポートフォリオ、プロフィール）から抽出して一般化したものです。それらの見た目はスキルに含めていません。この README もこのスキルで作りました。生成スクリプトは [`scripts/readme/build.mjs`](scripts/readme/build.mjs)、デザインの説明は [`docs/readme-design.md`](docs/readme-design.md) にあります。

<h2><a id="license"></a>
<!-- github-readme-svg:ja-h-license -->
<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-h-license-dark.svg"><img src="assets/readme/ja-h-license-light.svg" width="100%" height="36" align="absbottom" alt="ライセンス"></picture>
<!-- /github-readme-svg -->
</h2>

[MIT](LICENSE)
