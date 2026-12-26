# github-readme-svg

[English](README.md) | 日本語

GitHub の README に載せる図を SVG で作るエージェントスキルです。タイトル、見出し、仕組みの図、動くイラストを画面幅とテーマごとに描き分け、本物の GitHub のページで表示を確かめながら仕上げます。

```sh
npx skills add Soki0909/github-readme-svg
```

<p>
<!-- github-readme-svg:ja-widths -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-narrow-dark.svg"><img src="assets/readme/widths-narrow-light.svg" width="100%" align="absbottom" alt="作者の GitHub プロフィールの README を、github.com の本文欄の幅 846、618、438、308px で、それぞれライトとダークで表示したもの。題名、リンク、ポートフォリオの案内は幅ごとに描き分けてあり、縮めてはいない。作品の欄は2列から1列に変わる。"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-compact-dark.svg"><img src="assets/readme/widths-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-mid-dark.svg"><img src="assets/readme/widths-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/widths-dark.svg"><img src="assets/readme/widths-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

作者のプロフィール README を GitHub で表示した画面です。幅に合わせて図を縮小するのではなく、幅ごとに描いた図へ切り替えています。

## 使い方

導入したら、エージェントに普段の言葉で頼みます。

```text
この README をランディングページのような見た目にして
```

```text
処理の流れを README の図にして。スマホでも読めるように
```

```text
プロフィールの README を、ポートフォリオサイトの雰囲気に合わせて作り直して
```

```text
README の図がスマホのダークモードで読めないので直して
```

図1枚だけでも、README 全体でも頼めます。

## よくある崩れと対応

| README の図でよくあること | このスキルの対応 |
|---|---|
| PC 用の図が縮小され、スマホで文字が読めない | 本文欄の幅ごとに図を描き、どの幅でも文字を 12.5px 以上で表示する |
| ダークモードで文字や線が背景に埋もれる | ライト用とダーク用を別々に描く |
| `<picture>` を設定したのに、PC でスマホ用の図が表示される | GitHub に書き換えられない形で `<picture>` を書く |
| 手元では表示される写真やフォントが、GitHub では表示されない | 写真とフォントを SVG の中に埋め込む |
| 別の環境で文字が枠からはみ出す | 複数のフォントで文字のはみ出しと重なりを検査する |
| 図にしたら、コマンドをコピーできなくなった | コマンドとコードは Markdown のまま残し、図には内容を書いた代替テキストを付ける |

## 作業の進み方

<p>
<!-- github-readme-svg:ja-rounds -->
<picture><source media="(min-width: 481px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-narrow-dark.svg"><img src="assets/readme/ja-rounds-narrow-light.svg" width="100%" align="absbottom" alt="1. 読む (文章、コード、画面), 2. 聞く (どこまで図にするか), 3. 方向の確認 (一覧画像を見せて許可を取る), 4. 描く (全部の幅と両テーマで), 5. 確かめる (GitHub のページにはめ込んで), 6. 直す (見つけた崩れを全部)。4〜6 をきれいになるまで繰り返す。"></picture><picture><source media="(max-width: 480px), (min-width: 668px) and (max-width: 767px), (min-width: 932px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-compact-dark.svg"><img src="assets/readme/ja-rounds-compact-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 667px), (min-width: 768px) and (max-width: 931px), (min-width: 1266px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-mid-dark.svg"><img src="assets/readme/ja-rounds-mid-light.svg" width="100%" align="absbottom" alt=""></picture><picture><source media="(max-width: 1265px)" srcset="assets/readme/hide.svg" width="0" height="0"><source media="(prefers-color-scheme: dark)" srcset="assets/readme/ja-rounds-dark.svg"><img src="assets/readme/ja-rounds-light.svg" align="absbottom" alt=""></picture>
<!-- /github-readme-svg -->
</p>

途中で決めてもらうことは、主に2つです。

1. **どこまで図にするか。** 次の4段階から選びます。

   | 段階 | 図にするもの |
   |---|---|
   | 1. 冒頭 | タイトル |
   | 2. 図 | 1に加えて、仕組みの図、画面、手順 |
   | 3. 見出しも | 2に加えて、すべての見出し |
   | 4. 全部 | 3に加えて、表、リスト、リンクのボタンなど。文章とコマンドは Markdown のまま |

2. **デザインの方向。** PC とスマホ、ライトとダークの下描きを1枚の画像で見せます。

方向が決まったら残りの図をすべて描き、GitHub のページに当てはめて撮影し、見つけた崩れを直します。直すところがなくなるまで、これを繰り返します。

## デザインと文章

このスキルが受け持つのは、図を GitHub で正しく表示する部分です。見た目の型は用意していません。

- **デザイン**は、依頼の内容、リポジトリの `DESIGN.md`、製品の画面やロゴから決めます。デザイン用のスキルが入っていれば、それも参考にします。手がかりがなければ、案を示して尋ねます。
- **文章**は先にできている必要があります。内容が足りないときは図を描く前に伝え、誰が書くかを尋ねます。

## GitHub の README でできること

README の SVG は画像として読み込まれるため、Web ページと同じようには動作しません。主なものを挙げます。

| 試したこと | 結果 | 確認 |
|---|---|---|
| SVG の中の CSS アニメーション | 動く | 2026-11 |
| SVG の中のホバー | 反応しない | 2026-12 |
| SVG の中の外部フォントと外部画像 | 読み込まれない | 2026-12 |
| 図をクリックして開閉する見出し | `<details>` と `<picture>` の組み合わせで作れる | 2026-12 |
| Markdown に直接書いた `<svg>` | 削除される | 2026-12 |

ほかの検証結果と確かめ方は [`github-constraints.md`](skills/github-readme-svg/references/github-constraints.md) にあります。

## 必要なもの

| | 用途 |
|---|---|
| Agent Skills に対応したエージェント | Claude Code で動作を確認 |
| Node.js 18 以上 | 図の生成と検査 |
| Playwright | 文字のはみ出しの検査と、画面の撮影 |
| ログイン済みの GitHub CLI（`gh`） | push していない README を GitHub のページで確かめるとき |

Playwright はスキルのフォルダーに入れられるため、対象のリポジトリには何も追加されません。

## 向いていない用途

- README の文章を書く、整理する
- バッジを追加する
- GitHub 以外のサイトに載せる図を作る

また、図の中の文字は、ページ内検索、コピー、自動翻訳の対象になりません。図を多く使う README には、文字だけの版を添えることを提案します。

## ライセンス

[MIT](LICENSE)

この README の図も、このスキルで作っています。生成の仕組みは [`docs/readme-design.md`](docs/readme-design.md)、同梱の道具の一覧は [`SKILL.md`](skills/github-readme-svg/SKILL.md#bundled-scripts) にあります。
