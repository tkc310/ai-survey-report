# 月次 AI 調査サマリー 2026-11

対象: 2026-11-01〜11-30（JST）。読んだもの: [2026-11-07](2026-11-07.md)、[2026-11-14](2026-11-14.md)、[2026-11-21](2026-11-21.md)、[2026-11-28](2026-11-28.md)、[2026-11-01 のデザイン向けアドホック](2026-11-01-adhoc-design.md)、[logs/feedback.md](../../logs/feedback.md)、[logs/runs/](../../logs/runs/) の 11月分。比較の直前の表は [2026-10 の月次](2026-10-summary.md) の月末表。週次とログは書き換えていない。設定とスキルも変えていない。

価格は 100 万トークンあたりの入力/出力（USD）。表の各セルは「1位 / 2位 / 3位」。11月の週次は「モデル（推奨エフォート）」。

確認できなかったこと:

- 11/1〜11/6 だけの週次は無い。最初の週次である 2026-11-07 号のニュース対象は 10/31〜11/07 で、11/4 と 11/5 の発表を含む。推奨表は発行日の 11/13 に開き直した公開データで、11/8 以降の発表を含む。
- 11/29〜11/30 に、推奨表を動かす新しいフロンティアモデルの公式発表は、11/30 に開いた Anthropic のモデル一覧と OpenAI の Model Release Notes（最新の 11月項目は 11/24）では確認できなかった。リーダーボードの点数は取り直していない。
- arena.ai（WebDev、Text-to-Image）は 11/30 の GET が 403 で、本文は取れなかった。404 ではない。点数は各週次が書いた値のまま。
- Design Arena の `/leaderboard/website` と `/leaderboard/ui-components` は、11/30 に開くと query 付きの URL へ転送された。転送先の表は取り直していない。
- 2026-11-21 号が Neon の出典にした Yahoo!ニュースの URL は、11/30 に開くと 404 だった。2026-11-14 号の ChatGPT Wallet の Yahoo!ニュース URL も 404 だった。
- Qwen4-Max プレビューの URL は、11/30 に開くと正式版のドキュメントへ転送される。ページは、プレビューは退役し、正式版の料金で課金される、と書く。プレビュー期間の「公開ベンチなし」は 11-14 号の記録のまま。
- 映像・音声・画像・音楽の節と、映像の話題性は 2026-11-28 号が初掲載。11/1〜11/20 のシェアと話題性の横断指標は週次に無い。
- AI 駆動開発のトレンド節も 2026-11-28 号から。それ以前の週次は pstack の節で、ハーネスと理解の支援は週次に無い。

外部リンクは、このファイルを書いた 2026-11-30 に開き直して生存を確認したものだけを出典にした。リーダーボードの点数は、週次が開いた日の値である。

## 1. 作業別おすすめモデル

### 1.1 月内の変化

#### 起点（2026-10-31。デザインだけ 2026-11-01）

10月の月末表に推奨エフォートは無い。デザイン行も無い。Claude 列は、10月の月次がコストを外して組み直した並び。

| 作業 | フラッグシップ | 妥当なコスパ | Claude 限定 |
| --- | --- | --- | --- |
| 文章作成・判断 | Claude Opus 5.5 / Gemini 4 Argon / GPT-6 Astra | Claude Sonnet 5.5 / GPT-6.1 Sol / GPT-6.1 Terra | Opus 5.5 / Sonnet 5.5 / Fable 5.1 |
| コーディング | Claude Opus 5.5 / Grok 4.7 / GPT-6 Astra | Grok 4.7 / GPT-6.1 Sol / Claude Sonnet 5.5 | Sonnet 5.5 / Opus 5.5 / 3位は確認できなかった |
| 複雑なコーディング | Claude Opus 5.5 / Gemini 4 Argon / Muse Wonder | Gemini 4 Argon（導入価格〜11/30） / Grok 4.7 / GPT-6.1 Sol | 確認できなかった |
| レビュー | Claude Opus 5.5 / GPT-6 Astra / Gemini 4 Argon | Claude Sonnet 5.5 / GPT-6.1 Sol / Grok 4.7 | Opus 5.5 / Sonnet 5.5 / Fable 5.1 |
| オーケストレーション | Claude Opus 5.5 / GPT-6 Astra / Gemini 4 Argon | GPT-6.1 Terra / GPT-6.1 Sol / Claude Sonnet 5.5 | Opus 5.5 / Sonnet 5.5 / 3位は確認できなかった |

デザインの起点は 2026-11-01 のアドホック（コードで UI を作る作業。週次の推奨表は変えていない）。

| 観点 | 1位 / 2位 / 3位 |
| --- | --- |
| フラッグシップ | Opus 5.5（Max） / GPT-6 Astra（xhigh） / Muse Wonder（max） |
| 妥当なコスパ | Sonnet 5.5（xhigh） / Muse Spark 1.3（xhigh） / GPT-6.1 Sol（Max） |
| Claude 限定 | Opus 5.5（Max） / Sonnet 5.5（xhigh） / Fable 5.1（Max） |

根拠は WebDev Arena（最終更新 10/27。Opus Max が 1810 の 1位）と Design Arena（11/1）。UI Component の 1位は Astra（xhigh、1397）。Website の 1位は Wonder（max、1370）。1位が分かれるため併記している。

#### 2026-11-07 号: フラッグシップ先頭が Fable 5.2 になる

発行は 11/13。11/7 の定期実行は利用枠切れで本文が止まり、11/13 に調べ直している。セルには推奨エフォートが付いた。`logs/feedback.md` の 2026-10-31（モデル × エフォート、Claude 列はコスト無視）と 2026-11-01（デザイン行）は、この号から週次の表に入っている。

入れ替えの中心は Claude Fable 5.2（11/9、$8/$40）と、Gemini 4 Carbon の一般提供（11/10、導入価格は 11/30 まで $2/$10）。[A7][G7]

- 文章・コーディング・複雑なコーディング・レビュー・オーケストレーションのフラッグシップ 1位を、Opus 5.5 から Fable 5.2（xHigh）に変えた。FrontierCode 2.0 は xHigh で 49.1%、FrontierSWE v2 は 69.9%、Remote Labor Index は High で 41.3%（Opus は 21.3%）、OSWorld 2.1（オフライン、部分点）は 89.3%。WebDev は xHigh で 1838 の 1位（11/11 時点）。[A7][W1]
- 文章のフラッグシップ 2位は Opus 5.5（Max）。日常の第一選択は公式が Opus のまま、と号は書いている。3位は Carbon（High）。AA-Briefcase のルーブリックは Fable 66.1% が Opus 61.2% より高く、Elo は 1785 対 1800 で Opus が上。1位は RLI と Humanity’s Last Exam（ツールあり、Fable 74.2%）を優先している。[A7]
- コーディングのフラッグシップ 3位は GPT-6 Astra（Max）のまま。2位は Opus（Max）。Grok 4.7 は外れた。WebDev は xHigh で 1641 の 24位。[W1]
- 複雑なコーディングのフラッグシップは Fable（xHigh）/ Carbon（High）/ Astra（Max）。Muse Wonder は外れた。新しい FrontierSWE v2 / FrontierCode 2.0 の公式比較表に無く、WebDev の API 版（Max）は 1647 の 22位。[A7][W1]
- レビューとオーケストレーションのフラッグシップ 2位は Carbon（High）。AutomationBench は Carbon 53.9% が Fable 51.4% を上回る。3位は Opus（Max）。[A7][G7]
- 文章のコスパは Sonnet 5.5（High）/ Terra（中程度〜最大）/ Sol（Max）。10月の月末表は Sonnet / Sol / Terra で、Terra は 3位。11-07 号の表では Terra が 2位になる。号の本文は「コスパ 2位のまま」と書く。Terra は $1/$5 のまま。新しい GDPval は確認できず、号は 2位に置いている。[A4][O7]
- コーディングのコスパは Sonnet（xHigh）/ Sol（Max）/ Carbon（High）。Grok 4.7 は外れた。
- 複雑なコーディングのコスパは Carbon（High）/ Sol（Max）/ Sonnet（xHigh）。Argon と Grok は外れた。Carbon の $2/$10 は 12/1 から $4/$20。[G7]
- レビューのコスパ 3位は Grok 4.7 から Carbon（High）。オーケストレーションのコスパ先頭は Terra から Carbon（High）。2位は Terra、3位は Sol。
- デザイン行を新設。フラッグシップは Fable 5.2（xHigh）/ Astra（xhigh）/ Wonder（max）。WebDev の 1位、UI Component の 1位、Website（非エージェント）の 1位が分かれる。コスパは Sonnet（xHigh）/ Sol（Max）/ Spark 1.3（xhigh、$1.25/$4.25）。アドホックでは Spark が 2位、Sol が 3位だった。号は Design Arena 総合（エージェント複合）の Sol 1421 を 1位として、コスパ 2位に上げている。[W1][D1][D2][D3][M5]
- Claude 限定はコストを見ず、エフォート違いを含む。文章・コーディング・複雑なコーディングは Fable（xHigh）/ Fable（High）/ Opus（Max）。Fable の API 既定は `high`。公式は、最も難しい長時間作業に `xhigh`、天井の確認にだけ `max`、と案内している。High は FrontierCode 2.0 で約 45.3% と、Opus の最高 45.5% にほぼ並ぶ、と公式が説明する。[A7][A8]

検討して表に入れなかったもの:

- Gemini 4 Hydrogen（11/12）。WebDev は High で 1704 の 10位、暫定。発表が 11/7 号のニュース対象期間のあとなので、追記にだけ書いた。[G9][W1]
- Carbon のデザイン枠。WebDev 4位と Website の表記は暫定が多い。[W1][D2]
- 画像生成モデル。バナー・図解・画像の品質を比べる公開リーダーボードは、この号では確認できなかった。

#### 2026-11-14: セルの入れ替えは無い

6行 × 3列は 11-07 号と同じ。動いたのはデザインの理由に使う数字。

- Design Arena 総合（11/14 02:09 UTC）の 1位は Opus 5.5（high）の 1434。前号がコスパ 2位の根拠にした Sol（max）の 1421 は、1381 の 3位になった。Sol は $2/$10 で総合 3位、WebDev 6位なので枠には残し、総合 1位とは書かない。[D1][W1]
- UI Component の Sonnet 5.5 は 1390 の 2位（前号は 1388 の 3位）。エフォート表記は無い。Website の上位は Wonder（max）1378、Spark 1.3（xhigh）1360、Fable 1352、Astra（xhigh）1340 のまま。[D2][D3]
- Text-to-Image Arena（ページの日付は 11/12）を、画像そのものの品質として書いた。1位は GPT-Image-2.5 Sunburst の 1429（暫定）。作業別のデザイン表には混ぜていない。[I1]
- Hydrogen は WebDev が暫定 10位のまま。Qwen4-Max プレビュー（11/11）は、11-14 号が公開ベンチ無しとして表に入れなかった。11/30 にその URL は正式版へ転送されている。[G9][Q2][W1]

#### 2026-11-21: GPT-6.2 と Neon で、コスパと文章の 3位が動く

入れ替えは次のとおり。

- 文章のフラッグシップ先頭を Fable 5.2（xHigh）から Fable 5.2（High）に変えた。モデルは同じ。RLI の公開値は High の 41.3% で、xHigh の RLI は無い。API 既定も `high`。アプリと Claude Code の既定は Medium。FrontierCode 2.0 は High 45.3%、xHigh 49.1%。コーディング系の推奨努力は xHigh のまま。[A7][A8]
- 文章のフラッグシップ 3位を Carbon（High）から GPT-6.2 Astra（Max、$8/$40）に変えた。GDPval v2 は GPT-6 Astra 比 +6.2 ポイント、出力トークンは 22% 減。Agents’ Last Exam は Fable 比 +5.5 ポイント、コストは 5%、と OpenAI が書く。Fable 側はフォールバックした 9 タスクを除いた集計、と注記がある。絶対値は公開されていない。[O12]
- 文章のコスパを、Sonnet（High）/ Terra / Sol（Max）から、Sonnet（High）/ GPT-6.2 Sol（medium）/ Terra（medium）に変えた。6.1 Sol が 6.2 Sol になり、2位と 3位が入れ替わる。6.2 Sol の価格は $2/$10 のまま。文章だけのエフォート別点数は無く、API の出発点は medium。[O12]
- コーディングのフラッグシップ 3位を Astra（Max）から Sonnet 5.5（xHigh）に変えた。WebDev（ページの日付は 11/20、1,039,371 票）は Fable（xHigh）1824、Opus（Max）1819、Sonnet 5.5（xHigh）1772。前号（最終更新表示 11/11）は 1838 / 1815 / 1772。実行ログは、6.2 Astra（Max）が 1766 の 5位、旧 Astra（Max）が 1764 の 7位、と書いている。週次本文にこの 5位と 7位は無い。[W1]
- コーディングのコスパを、Sonnet（xHigh）/ 6.1 Sol（Max）/ Carbon（High）から、Sonnet（xHigh）/ Carbon（High）/ 6.2 Sol（Max）に変えた。6.2 Sol は 1754 の 8位、タスク単価 $1.51。Carbon は 1769 の 4位、タスク単価 $1.61。導入価格は 11/30 まで。[W1][G7]
- 複雑なコーディングのコスパ先頭を Carbon（High）から Neon（High、$3/$15）に変えた。FrontierCode 2.0 は既定の high で 46.2%。Coding Agent Index は 58.6 で 1位。WebDev は 1765 の 6位。xhigh の FrontierCode は公式ブログに無い。2位は 6.2 Sol（Max）。Carbon は 3位。Sonnet（xHigh）はこの行から外れた。FrontierCode 2.0 の Sonnet 点数は、この号の公式比較に無い。[G10][W1][A7]
- レビューのコスパ 2位を 6.1 Sol（Max）から 6.2 Sol（Max）に変えた。並びは Sonnet / Sol / Carbon のまま。
- オーケストレーションのコスパ 3位を 6.1 Sol から 6.2 Sol（Max）に変えた。先頭は Carbon、2位は Terra（medium、$1/$5）。Neon の Zapier AutomationBench 56.3% は、Fable 比較表の AutomationBench 53.9%（Carbon）と測定日が違うので引き算しない。OSWorld の Neon は公開されていないので、フラッグシップは動かさない。[G10][A7][O7]
- Claude 限定の文章は Fable（High）/ Opus（Max）/ Sonnet（High）。コーディング、複雑なコーディング、レビュー、デザインは Fable（xHigh）/ Opus（Max）/ Sonnet（xHigh）。前号のコーディング 2位だった Fable（High）は、FrontierCode が Opus の最高点と並び、WebDev の上位 15 に High が無い。[A7][W1]
- デザインの 3枠は入れ替えない。WebDev の 1位は Fable（xHigh、1824）、UI の 1位は Astra（xhigh、1390）、Website の 1位は Wonder（max、1369）。6.2 Sol は Design Arena の上位 15 に無いので、コスパ 2位は 6.1 Sol（Max）のまま。Spark 1.3 は $1.25/$4.25。[D1][D2][D3][M5]

検討して表に入れなかったもの:

- Hydrogen。WebDev は High で 1701 の 14位。xHigh は上位 15 に無い。Website は 1327 の 8位で暫定。[W1][D2]
- Qwen4-Max 正式版（11/16）。WebDev は xHigh で 1751 の 9位、タスク単価 $4.18。シンガポールの API は $1.50/$4.50。6.2 Sol（Max）の $1.51 より高い。発表文の Code Arena 6位と、11/20 の WebDev 9位は一致しない。号の順位は WebDev。[Q2][W1]
- Neon のデザイン枠。UI 6位は対戦 112、誤差 ±9.1%。[D3]
- MAI Code 2。WebDev の上位 15 に無く、相対性能の主張。プロモーション価格を含む。[MS1][W1]
- 6.2 Astra のデザイン枠。Website は暫定 5位、UI は 15位、総合は max で 7位。AA-3D の 1318 は 3D で、Website / UI ではない。[D1][D2][O12]

#### 2026-11-28: デザインの並びと、Neon の推奨エフォート

セルが動いたのは 2つ。

- デザインのフラッグシップを、Fable（xHigh）/ Astra（xhigh）/ Wonder（max）から、Fable（xHigh）/ Wonder（max）/ Astra（xhigh）に変えた。UI Component（11/28 02:15 UTC、票 114,206）の 1位が Astra（xhigh）1390 から Fable 5.2（表示名にエフォート無し）1393 に移った。対戦は 240。Astra（xhigh）は 1385 の 2位、対戦 678。Website の 1位は Wonder（max）1367 のまま。WebDev（ページの日付は 11/23、1,047,754 票）は Fable（xHigh）1822、Opus（Max）1820、Sonnet（xHigh）1773。1位と 2位の差は 2 点。[D3][D2][W1]
- 複雑なコーディングのコスパ先頭を Neon（High）から Neon（xHigh）に変えた。WebDev の行が xHigh の 1765、5位、タスク単価 $2.58。前号の同じ 1765 は High の 6位だった。公式ブログ（最終更新 11/23）の FrontierCode 2.0 は、既定の high で 46.2% のまま。xhigh の FrontierCode の点数はブログに無い。ブログは、xhigh が最も高い知能スコアで、最も難しい工学・分析・科学の仕事向け、と書く。[G10][W1]

動かなかった枠:

- 文章、コーディングの 3列、複雑なコーディングのフラッグシップ、レビュー、オーケストレーション、デザインのコスパと Claude 列。
- デザインのコスパ 2位は 6.1 Sol のまま。6.2 Sol は UI 15位、対戦 110。Design Arena 上の 6.1 Sol はエフォート表記が無く、WebDev の行は Max の 1745、10位なので推奨は Max。[D3][W1]
- Carbon の導入価格は、11/28 時点で 11/30 まで。この号では $4/$20 に切り替えていない。[G7]

UI の Fable は対戦 240。ページの説明は、評価が少ないモデルは十分な対戦（カテゴリにより、だいたい 200）まで暫定、と書く。Website の Fable には暫定の表示があった。UI の取得データに暫定フラグの列は無く、標準誤差は null。号は 1位の入れ替わりとして書き、誤差の数字は作っていない。月末の表もこのセルのままにし、対戦数を注記する。

Design Arena の `/leaderboard` は、11/28 02:17 UTC に開くと Human Intelligence Index だった。スコアは「100回のうち、Opus 5.5 の成果よりそのモデルの成果を選ぶ回数」で、Opus は 50。11/14 号と 11/21 号の総合はエージェント複合の Elo（11/21 は Opus high 1439）で、単位が違うので引き算しない。この総合の上位は Fable 54（標準誤差 2、対戦 4,883）、Opus 50（対戦 19,486）。見た目の制作の主根拠は Website と UI のまま。[D1]

### 1.2 月末時点の推奨表（2026-11-28）

2026-11-28 の週次のセルを、そのまま月末の表にする。11/30 に Carbon の公式ブログを開き直し、導入価格 $2/$10 は 11/30 まで、その後は $4/$20、と本文がまだ書いていた。11月の表は導入価格の側に置く。12/1 以降の単価でコスパ枠を組み直す作業は、このファイルではしていない。

| 作業 | フラッグシップ | 妥当なコスパ | Claude 限定（コストを無視した性能順） |
| --- | --- | --- | --- |
| 文章作成・判断 | Fable 5.2（High） / Opus 5.5（Max） / GPT-6.2 Astra（Max） | Sonnet 5.5（High） / GPT-6.2 Sol（medium） / Terra（medium） | Fable 5.2（High） / Opus 5.5（Max） / Sonnet 5.5（High） |
| コーディング | Fable 5.2（xHigh） / Opus 5.5（Max） / Sonnet 5.5（xHigh） | Sonnet 5.5（xHigh） / Carbon（High） / GPT-6.2 Sol（Max） | Fable 5.2（xHigh） / Opus 5.5（Max） / Sonnet 5.5（xHigh） |
| 複雑なコーディング | Fable 5.2（xHigh） / Carbon（High） / GPT-6 Astra（Max） | Neon（xHigh） / GPT-6.2 Sol（Max） / Carbon（High） | Fable 5.2（xHigh） / Opus 5.5（Max） / Sonnet 5.5（xHigh） |
| レビュー | Fable 5.2（xHigh） / Carbon（High） / Opus 5.5（Max） | Sonnet 5.5（xHigh） / GPT-6.2 Sol（Max） / Carbon（High） | Fable 5.2（xHigh） / Opus 5.5（Max） / Sonnet 5.5（xHigh） |
| オーケストレーション | Fable 5.2（xHigh） / Carbon（High） / Opus 5.5（Max） | Carbon（High） / Terra（medium） / GPT-6.2 Sol（Max） | Fable 5.2（xHigh） / Opus 5.5（Max） / Sonnet 5.5（High） |
| デザイン | Fable 5.2（xHigh） / Wonder（max） / Astra（xhigh） | Sonnet 5.5（xHigh） / GPT-6.1 Sol（Max） / Spark 1.3（xhigh） | Fable 5.2（xHigh） / Opus 5.5（Max） / Sonnet 5.5（xHigh） |

モデル名は、11-28 号の表から略した。Fable / Opus / Sonnet は Claude、Astra / Sol / Terra は GPT、Carbon / Neon は Gemini 4、Wonder / Spark は Muse。

デザインは 1位が分かれる。併記すると、WebDev（11/23）の 1位は Fable 5.2（xHigh、1822）、UI Component（11/28）の 1位は Fable 5.2（エフォート表記なし、1393、対戦 240）、Website（11/28）の 1位は Muse Wonder（max、1367）。フラッグシップの 3枠は、その並びの差を 1本の順位に畳んだ 11-28 号のセルである。UI の 2位は Astra（xhigh、1385、対戦 678）。Claude 列のデザインは WebDev の順で、UI では Sonnet（1374、対戦 703）が Opus（1367、対戦 498）より上、と号は書いている。[W1][D2][D3]

価格のメモ（11/30 に公式ページで再確認した範囲）:

- Fable 5.2 は $8/$40。高速モードは $16/$80。5.1 の $10/$50 から下がっている。[A7]
- GPT-6.2 Astra は $8 / キャッシュ $0.40 / $40。GPT-6 Astra の入出力より 20% 低い。GPT-6.2 Sol は $2 / $0.10 / $10 で、6.1 Sol と同じ。[O12]
- Neon は $3 / キャッシュ $0.15 / $15。コンテキストは 1M。既定の思考は high。xhigh は最も高い知能スコア、と公式が書く。FrontierCode の xhigh の点数は、11/30 に開いたブログにも無かった。[G10]
- Carbon の導入価格 $2/$10 は 11/30 まで。その後は $4/$20。[G7]
- Terra は $1/$5。Spark 1.3 は $1.25/$4.25。Sonnet 5.5 は $2/$10。[O7][M5][A4]

12月最初の号で見る、と 11-28 の実行ログが残している点: Carbon が $4/$20 になったあと、WebDev のタスク単価が導入価格のままか。コスパ枠の Carbon と Neon（$3/$15）の順は、そこで見直す。

## 2. AI 駆動開発のトレンド

11/7、11/14、11/21 の週次は pstack の節で、この節は無い。2026-11-21 の指摘で、11-28 号から pstack を外し、ハーネス・ガードレールと理解の支援を載せている。月内に週次が「特に話題」としたのは、下の 1件だけである。設定は変えていない。

pstack の既定そのものは、11/21 号が raw を開いた時点で前号と違っていた。実装系は `grok-4.7-xhigh-fast` から `claude-opus-5-5-xhigh-fast` になり、arena runners と interrogate reviewers に `claude-fable-5-2-high` と `gemini-4-neon-xhigh` が入った。提案は出したが、どの号も設定は変えていない。11-28 号は節ごと削除し、Opus の `-fast` が Task 一覧にあるかの再確認はしていない。

### ハーネス・ガードレール

- **Claude Ship（Anthropic、11/23、ベータ）**: GitHub 上のプルリクエストを、レビューし、直し、チームがリポジトリに書いた承認方針で通すかを決める。中身は、一般提供済みの Code Review と、ベータの PR Steward、Claude Approvals。PR Steward は落ちた CI、コンフリクト、レビューコメントに手を入れ、マージはしない。毎 push のあと、何を変えたかと戻し方をコメントする。`@claude stop` で手を引く。Claude Approvals は、方針が許す定型の変更だけを承認し、それ以外は人に回す。公式は、まず observe-only で様子を見てから、ブランチ保護に組み込むよう勧めている。対象は Claude Team と Enterprise の GitHub リポジトリ。利用はトークン課金。Zero Data Retention、HIPAA 構成、顧客管理の暗号鍵では使えない。Yahoo!ニュース級の日本語記事は、11-28 号では確認していない。TechCrunch が 11/23 に報じた。11/30 に公式記事と TechCrunch の URL は開いた。[B1][B2]

週次が例に挙げていた XState、Effect、Bend は、11月の週次本文には出ていない。

### 理解の支援

- 11-28 号は「今週は特になし」。`https://github.com/fkubota/understand-mode` を含む理解支援ツールで、11月の週次が話題として書いたものは無い。

## 3. 映像・音声・画像・音楽

この節は 2026-11-28 号が初掲載で、月末時点の表は同号が 11/28 に開いた値である。11/30 には取り直していない。前週との差は週次に無い。利用者シェアの公式値は、4分野とも公開データなし。推定は推定と書く。

### 3.1 月末時点の表

#### 映像

音声ありの品質は、Artificial Analysis の AA-Video-T2V v2.1（同じプロンプトの 2本を、音声つきで人が選ぶ。Kling 3.0 1080p Pro を 1000 に固定）。上位の順位幅は重なる。[V1]

| 順位 | モデル | Elo | 順位幅 | 1分あたりの API 価格 |
| --- | --- | --- | --- | --- |
| 1 | Wan 3.0（Alibaba、2026-08） | 1175±12 | 1-3 | $12.00 |
| 2 | Utopai X（API なし、2026-09） | 1173±12 | 1-3 | なし |
| 3 | MiniMax H3（768p、2026-07） | 1164±12 | 2-5 | $4.80 |
| 4 | Hyperflow H3（2026-09） | 1156±13 | 3-10 | 未提供 |
| 5 | Dreamina Seedance 2.5（2026-07） | 1154±12 | 3-10 | $34.12 |

同じページのほか: Kling 4.0 は 11位（1144±15、順位幅 5-14、$12.60/分）。Grok Imagine Video 1.5 は 20位（1051±12）。Veo 3.1 は 30位（964±13、$24.00/分）。開いた 39 位までに Sora と Runway は無かった。音声なしの別ボード（AA-Video-T2V-Silent v2.1）の 1位は HeyGen Video 1 の 1147。音声ありの 1位とは違う。[V1]

利用規模の推定は、OneLittleWeb の 2026年10月のウェブ訪問（第三者の推定。カテゴリ内の訪問シェア。公式の売上や MAU ではない。親子サイトを別々に数える重複があり得ると、ページ自身が書く）。1位は Higgsfield の 29.70%（月間 57.16M）、2位は HeyGen の 7.01%（13.49M）、3位は Wondershare の 5.39%、4位は Invideo AI の 4.85%、5位は Google Veo 3 の 4.61%（8.87M）。Runway は 6位 4.15%、Kling AI は 15位 1.66%、Alibaba Wan は 18位 1.34%、Sora は 38位 0.26%。10月の推定なので、11月の週次変化ではない。11月の版は、11-28 号の時点では無かった。[V2]

品質の上位（Wan、MiniMax、Seedance）と、推定トラフィックの上位（Higgsfield、HeyGen、Veo、Runway）は一致しない。シェアの公式値は公開データなし。

#### 音声（テキストの読み上げ）

利用者シェアは公開データなし。自然さは Artificial Analysis の Provider Voice Arena（各社の自分の声。同じ文章を聞いて人が選ぶ）。上位 3つの順位幅は 1-3 で重なる。[S1]

| 順位 | モデル | Elo | 順位幅 | 100万文字あたり |
| --- | --- | --- | --- | --- |
| 1 | Qwen-Audio-3.1-TTS-Plus（2026-09） | 1349±19 | 1-3 | $27.59 |
| 2 | Eleven v4 Turbo（2026-09） | 1344±14 | 1-3 | $40.00 |
| 3 | Eleven v4（2026-09） | 1340±14 | 1-3 | $80.00 |
| 4 | StepAudio 3 TTS（2026-11） | 1308±16 | 4-6 | $14.00 |
| 5 | Sonic 3.6（2026-08） | 1297±12 | 4-6 | $49.00 |

OpenAI の TTS-1 HD は 45位（1109±11）。Azure HD 2.5 は 34位（1153±11）。日本語だけの順位は、このページには無かった。[S1]

#### 画像

サービス横断の利用者シェアは公開データなし。Midjourney 単体では、Semrush が 2026年10月の訪問を 9.25M と推定している。1サイトの推定で、横断のシェアではない。[I2]

品質は Text-to-Image Arena（ページの日付は 11/21、87 モデル、票 7,045,110）。1位は GPT-Image-2.5 Sunburst の 1429（1枚 $0.04）、2位は GPT-Image-2.6 Sunburst（Medium）の 1412（$0.05）、3位は GPT-Image-2.5 Flare の 1400（$0.04）、4位は MAI-Image-2.7 の 1385（$0.03）、5位は GPT-Image-2（Medium）の 1382（$0.04）。ページ日付 11/16 の週次は 1428 / 1410 / 1400 / 1387 で、1位は同じ。Images 2.6 の Medium 以外は上位に無い。バナーや図解に特化した公開リーダーボードは、11月の週次では見つかっていない。[I1]

#### 音楽（テキストや歌詞から曲）

歌入りの品質は AA-Music-Vocal v1.1（同じプロンプトからモデルが歌詞と歌を作り、検証済みの評価者が各曲を 10秒以上聞いて選ぶ。公開の投票は点数に入らない。MiniMax Music 3.0 を 1000 に固定）。サービスは各社の一番上のモデル。Suno の v6-mini はボードの 3位（1138±17）だが、同じサービスなので行は v6 にまとめてある。[Mu1]

| サービス順位 | サービス（モデル） | ボード上の順位 | Elo | 順位幅 | サンプル |
| --- | --- | --- | --- | --- | --- |
| 1 | ACE Music（v1） | 1 | 1161±19 | 1-2 | 2,612 |
| 2 | Suno（v6） | 2 | 1144±17 | 1-3 | 3,518 |
| 3 | Mureka（V9.5） | 4 | 1108±17 | 4-5 | 3,580 |
| 4 | Migu Music（v1.0） | 5 | 1092±20 | 4-5 | 2,062 |
| 5 | Google Lyria（Lyria 3.5） | 7 | 1053±17 | 6-8 | 3,631 |

1位と 2位の順位幅は重なる。ACE Music の自社ページは 1160 と書き、11-28 号の点数は同じ日に開いた公式ボードの 1161。Migu Music v1.0 の製品ページは、号の時点で特定できていない。Eleven Music v2.5 は 9位。開いた 15 位までに Udio と Stable Audio は無かった。[Mu1][Mu4]

楽器のみ（AA-Music-Instrumental v1.1）の 1位は Suno v6 の 1148±22。ACE Music は開いた 19 位までに無かった。歌入りの 1位とは違う。Stable Audio のドキュメントは、歌詞として聞き取れる歌は想定せず、楽器が中心、と書く。[Mu2]

利用者シェアは公開データなし。公開の規模があるのは Suno だけ。About は、曲を作った人が 1億人超、2026年に 35カ国で音楽アプリ 1位、調達は 7.75億ドル、と書く。有料会員と売上の 11月の値は、このページには無い。日付のある有料と売上は、2026年2月27日の TechCrunch が伝えた有料 200万人、年間経常収益 3億ドルと、2026年10月1日の発言を Music Business Worldwide（10月2日）が伝えた「最後に出した数字は有料 200万、売上 3億ドル。今はそれを far beyond だ」（新しい数字は出していない）。[Mu6][Mu7][Mu8]

11月に週次が添えた配信側の動き: Tidal は、完全に AI で生成したと判断した曲を 2026-12-09 から外す、と Variety（11/24）が報じた。同記事は、直近 90日に届いた曲の 43% が AI 生成と検出された、96% の AI 生成曲は再生 0、外れるのは 2,900万曲、1日 8万〜8.5万曲を拒む、と Tidal の責任者の X として書く。どの生成サービスかは記事に無い。Hacker News は 11/28 時点で 337ポイント、コメント 346。11/30 に開き直すと 337ポイント、コメント 348。[Mu19][Mu20]

### 3.2 映像の話題性（月間に週次が集めた範囲）

横断の公式指標は無い。11-28 号が順位に使ったのは、LaunchFeed が X の表示数として 2026-11-28 に出していた「今週」のリスト（102件）のうち、映像を作るモデルの発表 3件だけである。対象週は 11/21〜11/28。11/1〜11/20 の同じ尺度は週次に無い。X の投稿ページは 403 で、表示数は LaunchFeed の計測であり、X の公式数ではない。YouTube の再生数は取れなかった。Hacker News のポイントは単位が違うので順位に使っていない。この 3件の Yahoo!ニュースは、号の検索では期間内に見つかっていない。[Vb1]

| 順位 | 話題 | X の表示（LaunchFeed、2026-11-28） | どの観点で話題か |
| --- | --- | --- | --- |
| 1 | Higgsfield が MAGI-2 を提供（投稿は 11/24） | 253万。返信 162、リポスト 412、いいね 2,300 | 1回で最長 30秒の 1080p を音声付きで作る、という提供開始。投稿は 1秒 0.08 ドルと書く。 |
| 2 | 開発元の MAGI-2（同じ週の別投稿） | 112万。返信 299、リポスト 312、いいね 2,360 | テキスト、画像、動画、音声から、音声付きの 1080p を最長 30秒作る、という開発元の告知。1位と同じモデル。 |
| 3 | PixVerse V6 が Akool で提供（投稿は 11/24） | 32.76万。返信 21、リポスト 37、いいね 874 | 3月に出たモデルが、別のサービスでも使えるようになった。 |

1位の仕様は、開いたページで食い違う。Sand のブログ（11/24）は合計 480B、動作は約 28B、最長 30秒、1080p、25fps。Higgsfield の製品ページも 480B。投稿の引用はオープンウェイト 400B、1秒 0.08 ドル。製品ページの単価は 1秒 2.5 クレジットで、ドルへの換算はページに無かった。Higgsfield の自社アリーナ（11/24、6モデル）は MAGI-2 が 1146 の 2位、Seedance 2.5 が 1219 の 1位で、上の Artificial Analysis とは混ぜない。HN は 2ポイント。[Vb2][Vb3][Vb4][Vb16]

順位に入れなかったもの（号のまま）: Apple FastFrames（研究。HN 10ポイント。LaunchFeed の今週リストに無く、X の表示数は公開データなし）、Google の特許記事（提供開始ではない。HN 8ポイント）、Google Flow の Veo 3.1 Fast / Quality と Omni Flash 1.1 の 12/5 終了（公式ヘルプにはある。表示数が無く順位は付けない）、Runway MCP（紹介記事は 2026-05-27）、Kling（今週の LaunchFeed と期間内の HN に、新しい映像モデルの発表は無かった）。[Vb7][Vb11][Vb12][Vb1]

## 4. 11月に話題性が高かったニュース

週次に載った項目から 5件に絞った。基準は、Yahoo!ニュースまたは The Verge / CNBC が報じ、かつ推奨表の複数枠を動かすか、月内に報道が重なった発表。各リンクは 2026-11-30 に開き直した。

同じ基準では外した週次の項目: GPT-6 Cyber、Gemini Omni 1.2 Flash、Images 2.6、Hy4、Claude Personal Finance、Qwen4-Max、Haru 4B、Gemini Robotics 2.5、MAI の 7モデル、Claude Meetings、Muse Ember、Hydrogen。ChatGPT Wallet は The Verge の URL は開いたが、週次の Yahoo!ニュース URL が 404 だったので、この 5件には入れていない。

### Claude Fable 5.2 / Mythos 5.2（Anthropic、11/9）

一般向けが Fable、サイバーとライフサイエンスの検証プログラム向けが Mythos で、中身は同じモデル。$8/$40（5.1 の $10/$50 から下げ）。高速モードは $16/$80。FrontierCode 2.0 は xHigh で 49.1%、High で 45.3%。Remote Labor Index は High で 41.3%。11-07 号から、文章・コーディング・複雑なコーディング・レビュー・オーケストレーションのフラッグシップ 1位は Fable で、月末も 1位のまま。The Verge と CNBC が報じた。週次は Yahoo!ニュースの URL を付けていない。[A7][V3][C1]

### Gemini 4 Carbon の一般提供（Google、11/10）

10月の月末では API 未公開のため表外だった。11/10 から有料の Gemini API などで一般提供。導入価格は Argon と同じ $2/$10 で、11/30 に開いた公式ブログも、その後は $4/$20 と書いている。AutomationBench は Fable の比較表で 53.9%。月末の表では、複雑なコーディングとレビューとオーケストレーションのフラッグシップ、および複数のコスパ枠に残っている。The Verge が報じた。[G7][A7][V4]

### GPT-6.2 Astra / Sol（OpenAI、11/17）と、チャットタブへの提供（11/23）

11/17 の発表で、Astra は難しい専門業務向け（$8 / キャッシュ $0.40 / $40）、Sol は日常向け（$2 / $0.10 / $10、6.1 Sol と同じ）。API の出発点は medium。GDPval v2 は Astra が GPT-6 Astra 比 +6.2 ポイント、出力トークン 22% 減。FrontierCode 2.0 では Sol が Astra と 0.5 点差、約 5分の 1 のコスト（どちらも max）。Astra は、外部公開モデルとして初めて AI Self-Improvement が High、と公式が書く。11-21 号から文章のフラッグシップ 3位と、複数のコスパ枠が 6.2 に替わった。Yahoo!ニュース（Web担当者Forum）が報じた。[O12][Y5]

11/23 は、チャットタブ向けに調整した GPT-6.2 Sol を、Plus、Pro、Business、Enterprise に世界で順次、という別の提供開始。Work と Codex のモデルはこのリリースでは変えない、と公式が書く。チャットタブの社内評価で、画像理解は GPT-6 の 47.4% から 71.7%、難しい指示への追従は 62.5% から 78.1%。Yahoo!ニュース（CNET Japan）が報じた。[O14][Y10]

### Gemini 4 Neon（Google、11/18）

複雑なコーディングと分析向け。$3 / キャッシュ $0.15 / $15、コンテキスト 1M。思考は 4段で、既定は high。Artificial Analysis Intelligence Index は xhigh で 61 の総合 3位。Coding Agent Index は 58.6 の 1位。FrontierCode 2.0 は high で 46.2%。Zapier の AutomationBench は 56.3% で 1位、と公式が書く。11-21 号から複雑なコーディングのコスパ先頭になり、11-28 号で推奨エフォートが xHigh になった。xhigh の FrontierCode の点数はブログに無い。11-21 号の Yahoo!ニュース URL は 11/30 に 404 だった。同じ発表を伝える CNET Japan の Yahoo!ニュースは開いた。[G10][Y6]

### GLM-5.4（Z.ai、11/23）

同社のフラッグシップとして初めて Loop Transformer を使う。GLM-5 の 28 層を 2回繰り返す。パラメータは 750B のまま、同社は 2T〜3T 級に並ぶ知能、と書く。これは同社の主張で、750B モデル自体のベンチマーク点数は公式ブログに無かった。30B でパラメータを揃え、学習計算を約 10% 増やした比較では、GPQA-Diamond や MMLU-Pro などで平均出力長が 10〜14% 減った、と公式が書く。推奨表には入っていない。Yahoo!ニュース（PC Watch、11/24）が報じた。[Z1][Y9]

## 5. 実行ログから見た改善点と手順の変更提案

提案だけを書く。スキル、週次の本文、pstack の設定は変えていない。実施は依頼者の了承後。

11月の実行ログは 5本ある。11-01（アドホック）、11-07、11-14、11-21、11-28。`logs/feedback.md` の 11月の指摘（デザイン行、pstack の廃止とトレンド節、映像・音声・画像、音楽と映像の話題性）は、それぞれの週次に反映済みで、未反映の指摘は残っていない。

ログと週次を突き合わせて見えた点と、手順への提案:

1. 定期実行がクラウドエージェントの利用枠で止まったときは、調査メモをその場で `logs/runs/` に書く。11/7 は調査まで終わったと本文が書くが、メモはディスクに残らず、11/13 に公式ソースから調べ直している。発行日と、ニュースの対象期間と、推奨表の時点がずれているので、月次では 11-07 号を「11/13 時点の表」と書いた。
2. 推奨表のセルは「モデル × エフォート」のまま続ける。11月の週次はこれを守っている。根拠ベンチに努力が付いていない枠（文章の 6.2 Sol、Design Arena 上でエフォート表記が無い行、Neon の FrontierCode xhigh）は、週次どおり「公開データなし」とし、別のボードの努力を流用して点数を作らない。
3. Design Arena の総合は、単位が変わったら前号と引き算しない。11/14 号と 11/21 号はエージェント複合の Elo、11/28 号は Human Intelligence Index（Opus = 50）だった。順位は時刻付きの表だけを使う。UI の 1位が対戦 240 のときは、推奨セルの注記に対戦数を残す。次号も、対戦が少ない 1位を維持するかを対戦数で判断する、と 11-28 のログが書いている。
4. 新しい節を月の途中で始めた月は、月次に「初掲載。前週比は週次に無い」と書く。映像の推定トラフィックは 2026年10月の第三者推定で、11月のシェアではない。音声ありと音声なし、歌入りと楽器のみは混ぜない。横断の利用者シェアが無ければ「公開データなし」のまま。LaunchFeed の表示数は X の公式数ではない、という注記を月次でも残す。
5. 月次で週次の出典 URL を開き直す。死んだリンクは月次の出典にしない。週次ファイルは書き換えない。今回、11-21 号の Neon の Yahoo!ニュースと、11-14 号の ChatGPT Wallet の Yahoo!ニュースは 404 だった。Neon は別の生存 URL を使い、Wallet は 5件から外した。
6. Carbon の導入価格は 11/30 で終わる。12月最初の号で、$4/$20 への切り替えと、WebDev のタスク単価が導入価格のままかを見て、コスパ枠の Carbon と Neon の順を見直す。この提案は 11-07 からログに繰り返されていて、11月の週次は切り替え前の価格のまま表に残している。
7. FrontierCode の第三者サイトの絶対値は、Anthropic または Cognition の本文と一致するまで使わない。11月の週次はこの線を守っている。Neon の xhigh が公式ブログに出たら、複雑なコーディングの推奨努力を見直す。
8. 実行ログは週次と同じ PR に含める。11月は各号がこれをしている。11/7 の初回だけ、止まった時点のログが無い。

## 出典

記号は 2026-11-28 号に合わせ、そこに無いものは号の記号か、このファイルで足した記号を使う。11/30 に開き直して本文に使ったものだけを載せる。リーダーボードの点数は週次の値で、11/30 に表は取り直していない。

- [A4] https://www.anthropic.com/claude-sonnet-5-5
- [A7] https://www.anthropic.com/claude-fable-and-mythos-5-2
- [A8] https://platform.claude.com/docs/en/models/fable-5-2/overview
- [G7] https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/
- [G9] https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/
- [G10] https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/
- [O7] https://openai.com/index/introducing-gpt-6-1-terra/
- [O12] https://openai.com/index/introducing-gpt-6-2-astra-sol/
- [O14] https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- [Q2] https://www.alibabacloud.com/help/en/model-studio/qwen4-max
- [W1] https://arena.ai/leaderboard/code/webdev
- [D1] https://www.designarena.ai/leaderboard
- [D2] https://www.designarena.ai/leaderboard/website
- [D3] https://www.designarena.ai/leaderboard/ui-components
- [I1] https://arena.ai/leaderboard/image/text-to-image
- [I2] https://www.semrush.com/website/midjourney.com/overview/
- [M5] https://dev.meta.ai/docs/pricing-rate-limits
- [MS1] https://microsoft.ai/news/microsoft-ignite-2026/
- [B1] https://claude.com/resources/articles/introducing-claude-ship
- [B2] https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/
- [Z1] https://z.ai/blog/glm-5.4
- [Y5] https://news.yahoo.co.jp/articles/5b92f5b269fb20533d87520df865dabf11cdb585
- [Y6] https://news.yahoo.co.jp/articles/d38160caa2d2e229d17d7a6587bba1c2304c2b01
- [Y9] https://news.yahoo.co.jp/articles/2d37cba909d1a7e6164a3bb292aa9ebd5638d8d9
- [Y10] https://news.yahoo.co.jp/articles/2bcac2df3dc3f0cc357889570e402d8b60356dc8
- [V1] https://artificialanalysis.ai/video/leaderboard/text-to-video
- [V2] https://onelittleweb.com/digital-market-intelligence/ai-tools/video-generators/
- [V3] https://www.theverge.com/ai-artificial-intelligence/1030005/anthropic-claude-fable-mythos-5-2
- [V4] https://www.theverge.com/ai-artificial-intelligence/1030787/google-gemini-4-carbon-public-rollout
- [C1] https://www.cnbc.com/2026/11/09/anthropic-claude-fable-5-2-mythos-5-2.html
- [S1] https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice
- [Vb1] https://relvehq.com/launchfeed/this-week
- [Vb2] https://sand.ai/blog/magi-2/
- [Vb3] https://higgsfield.ai/announcing-magi-2
- [Vb4] https://relvehq.com/launchfeed/launch/x_2125290656692085164
- [Vb7] https://apple-aiml-research.github.io/ml-fastframes/
- [Vb11] https://support.google.com/flow/answer/16352836?hl=en
- [Vb12] https://runway.com/news/company-news/mcp
- [Vb16] https://news.ycombinator.com/item?id=50665865
- [Mu1] https://artificialanalysis.ai/music/leaderboard/vocals
- [Mu2] https://artificialanalysis.ai/music/leaderboard/instrumental
- [Mu4] https://acemusic.ai/acemusic-v1/
- [Mu6] https://suno.com/about
- [Mu7] https://techcrunch.com/2026/02/27/ai-music-generator-suno-hits-2-million-paid-subscribers-and-300m-in-annual-recurring-revenue/
- [Mu8] https://www.musicbusinessworldwide.com/suno-is-far-beyond-2m-subscribers-and-300m-in-revenue-says-mikey-shulman-who-argues-its-good-that-ai-music-has-no-firm-rules-of-the-road-yet/
- [Mu19] https://variety.com/2026/music/news/tidal-bans-ai-generated-music-tracks-1236956924/
- [Mu20] https://news.ycombinator.com/item?id=50630309

11-21 号の Neon の Yahoo!ニュース（404、月次では使っていない）: https://news.yahoo.co.jp/articles/17243d7ad958827973c66dfdf981d3543ccd27ce

11-14 号の ChatGPT Wallet の Yahoo!ニュース（404、月次では使っていない）: https://news.yahoo.co.jp/articles/cf03c69c32d0dccaa66ebb0274483fda9e66b73e

11-14 号の Qwen プレビュー URL（11/30 は正式版へ転送。月次の出典は [Q2]）: https://www.alibabacloud.com/help/en/model-studio/qwen4-max-preview
