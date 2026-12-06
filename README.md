<h1 align="center">
  <img src="docs/images/hero.png" alt="XVM-LS" width="100%">
</h1>

<p align="center">
  <a href="https://github.com/bamiyan/XVM-LS/releases/latest"><img src="https://img.shields.io/github/v/release/bamiyan/XVM-LS?include_prereleases&style=flat-square&label=release&labelColor=0b1220&color=00b8c4" alt="最新リリース"></a>
  <a href="https://github.com/bamiyan/XVM-LS/releases"><img src="https://img.shields.io/github/downloads/bamiyan/XVM-LS/total?style=flat-square&label=downloads&labelColor=0b1220&color=00b8c4" alt="ダウンロード数"></a>
  <img src="https://img.shields.io/badge/platform-Windows-00b8c4?style=flat-square&labelColor=0b1220" alt="Windows">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/bamiyan/XVM-LS?style=flat-square&labelColor=0b1220&color=00b8c4" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://github.com/bamiyan/XVM-LS/releases/latest"><b>ダウンロード</b></a> ・
  <a href="#クイックツアー">クイックツアー</a> ・
  <a href="#はじめかた">はじめかた</a> ・
  <a href="#画面の見方">画面の見方</a> ・
  <a href="#困ったときは">困ったときは</a>
</p>

XVM-LS は、World of Warships (WoWS) の戦闘を自動で検出し、味方と敵の戦績、チームの比較、戦闘後の結果、自分の戦績の推移を見やすく表示する非公式デスクトップアプリです。

## クイックツアー

<!-- 新しい動画 (xvm-ls-tour-web.mp4) を GitHub にアップロードしたら、下の URL を差し替える -->
https://github.com/user-attachments/assets/11d10836-ce43-471b-9e7b-2fd3e6cbbee0

## できること

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/feature-stats.png" alt="プレイヤー一覧" width="100%"><br>
      <b>戦闘が始まった瞬間に、全員の戦績</b><br>
      味方と敵 24 人の艦別・通算の戦績を自動で一覧に。クランタグと分艦隊もひと目でわかります。
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/feature-compare.png" alt="チーム比較" width="100%"><br>
      <b>どちらのチームが強いかを比較</b><br>
      勝率帯ごとの人数と、平均勝率・平均ダメージ・平均 K/D を並べて表示します。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/feature-result.png" alt="戦闘結果" width="100%"><br>
      <b>戦闘後は、全員の結果を追加</b><br>
      リプレイから与ダメージ・被ダメージ・観測・潜在ダメージ・撃沈数・XP を読み取ります。
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/feature-progression.png" alt="戦績推移" width="100%"><br>
      <b>自分の戦績の推移をグラフで</b><br>
      期間・艦種・艦艇で絞り込んで、勝率やダメージの変化を振り返れます。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/feature-widget.png" alt="戦績ウィジェット" width="100%"><br>
      <b>配信にも使える戦績ウィジェット</b><br>
      起動してからの勝敗・勝率・平均ダメージを、小さな別ウィンドウに表示します。
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/feature-layout.png" alt="レイアウト編集" width="100%"><br>
      <b>レイアウトは好みに合わせて</b><br>
      ブロックごとの表示・非表示や、一覧の文字サイズと行の高さを調整できます。
    </td>
  </tr>
</table>

<details>
<summary><b>目次</b></summary>

- [はじめかた](#はじめかた)
- [使い方](#使い方)
- [画面の見方](#画面の見方)
  - [戦闘ヘッダー](#戦闘ヘッダー) / [Battle Logs](#battle-logs) / [チーム比較](#チーム比較) / [プレイヤー一覧](#プレイヤー一覧)
- [戦績フィルタ](#戦績フィルタ)
- [戦績推移](#戦績推移)
- [戦績ウィジェット](#戦績ウィジェット)
- [レイアウト編集](#レイアウト編集)
- [データの管理](#データの管理)
- [設定](#設定)
- [アップデート](#アップデート)
- [困ったときは](#困ったときは)
- [注意事項とライセンス](#注意事項とライセンス)

</details>

## はじめかた

### 1. 必要なものを用意する

- World of Warships (リプレイ保存が有効になっていること)
- インターネット接続
- Wargaming Application ID — [Wargaming Developer Portal](https://developers.wargaming.net/) でアプリケーションを作成すると取得できます

### 2. インストールする

[Releases](https://github.com/bamiyan/XVM-LS/releases/latest) から最新版のセットアップファイル (`XVM-LS_x.x.x_x64-setup.exe`) をダウンロードして実行します。

### 3. 初回セットアップを済ませる

初回起動時にセットアップウィザードが開きます。「セットアップを開始」を押して、3 つのフェーズを順に設定してください。

<img src="docs/images/setup-phase01.png" width="620" alt="セットアップウィザード">

| フェーズ | 設定すること |
| --- | --- |
| 01 API Connection | Wargaming Application ID と、プレイしているサーバーの API リージョン (ASIA / NA / EU)。**接続テストに成功すると次へ進めます** |
| 02 Game Folder | World of Warships のインストール先フォルダ。リプレイフォルダは自動で設定されます |
| 03 Display (任意) | 言語、表示スケール、自分の行のハイライト、プレイヤー名のマスク。あとから[設定](#設定)で変更できます |

最後に **SAVE & RESTART** を押すと設定が保存され、アプリが再起動して戦闘の監視を始めます。

## 使い方

1. XVM-LS を起動しておきます。
2. World of Warships で戦闘を始めると、参加プレイヤーの戦績が自動で表示されます。
3. 戦闘が終わってリプレイが保存されると、与ダメージや XP などの結果が加わります。
4. 過去の戦闘は、左の Battle Logs から開き直せます。

まだ戦闘データがないときは待機画面が表示されます。

<img src="docs/images/empty-state.png" width="520" alt="待機画面">

## 画面の見方

![メイン画面](docs/images/overview.png)

| 番号 | 領域 |
| :-: | --- |
| 1 | [Battle Logs](#battle-logs) — 過去の戦闘の一覧と各種メニュー |
| 2 | [戦闘ヘッダー](#戦闘ヘッダー) — 表示中の戦闘の概要と操作ボタン |
| 3 | [チーム比較](#チーム比較) — 両チームの勝率分布と平均戦績 |
| 4 | [戦績推移](#戦績推移) — 自分の最近の戦績 |
| 5 / 6 | [プレイヤー一覧](#プレイヤー一覧) — 味方 (上) と敵 (下) の戦績 |

### 戦闘ヘッダー

<img src="docs/images/battle-header.png" alt="戦闘ヘッダー">

表示中の戦闘の Tier 帯・マップ・戦闘種別・自分の艦・勝敗と、操作ボタンが並びます。

| ボタン (左から) | 動作 |
| --- | --- |
| FILTERS | 戦績の集計条件を変更します ([戦績フィルタ](#戦績フィルタ))。ボタンには現在の条件が表示されます |
| 再取得 | 表示中の戦闘の戦績を取得し直します。**保存済みの戦績は上書きされます** |
| コンパクト切替 | 上部を 1 行にまとめ、プレイヤー一覧を広く使います |
| ウィジェット | [戦績ウィジェット](#戦績ウィジェット)を開閉します |
| ‹ ⟲ › | 前の戦闘 / 最新の戦闘 / 次の戦闘へ移動します |

コンパクト表示では、チーム比較と戦績推移が次のように 1 行にまとまります。

<img src="docs/images/compact-bar.png" alt="コンパクト表示">

### Battle Logs

<img src="docs/images/sidebar.png" width="240" alt="Battle Logs">

過去の戦闘が日ごとに並びます。見出しの数字は、その日の戦闘数と勝利数です。

- ◆ の色は勝敗を表します (緑 = 勝利、赤 = 敗北、グレー = 引き分け、枠だけ = 結果待ち)。
- 行にマウスを乗せると出る**鍵**で、その戦闘を自動整理と削除から保護できます。**ゴミ箱**は詳細データを削除し、戦績推移用のデータだけを残します。
- XVM-LS を起動していなかった間の戦闘も、リプレイが残っていれば取り込まれ、`REPLAY` の札が付きます。この戦闘には戦績データがなく、戦闘結果だけを確認できます。

<img src="docs/images/sidebar-footer.png" width="240" alt="サイドバー下部のボタン">

下部のボタンは左から、バージョン情報、[戦闘データ管理](#データの管理)、[レイアウト編集](#レイアウト編集)、[戦績ウィジェット](#戦績ウィジェット)、[設定](#設定)です。

### チーム比較

<img src="docs/images/team-comparison.png" width="880" alt="チーム比較">

円グラフは、チームのプレイヤーを勝率帯ごとに色分けして人数を示します。同じ色分けがプレイヤー一覧の勝率にも使われます。

| グレー | 赤 | 黄 | 緑 | 水色 | 紫 |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 500 戦未満・戦績なし | 49% 未満 | 49〜52% | 52〜57% | 57〜60% | 60% 以上 |

右の表は、平均勝率・平均ダメージ・平均 K/D を「自チーム / 差分 / 敵チーム」で比べます。集計には[戦績フィルタ](#戦績フィルタ)の条件が使われます。戦績がないプレイヤー (非公開や Bot など) を平均勝率にどう数えるかは、[設定](#設定)で変えられます。

### プレイヤー一覧

![プレイヤー一覧](docs/images/player-table.png)

| ゾーン | 内容 |
| --- | --- |
| IDENTIFICATION | プレイヤー名・Tier・艦名。名前をクリックすると、WoWS Numbers のページがブラウザで開きます |
| SHIP RECORD | いま乗っている艦での戦績 |
| CAREER TOTAL | [戦績フィルタ](#戦績フィルタ)の条件に合う通算戦績 |
| BATTLE RESULT | 戦闘後に加わる[戦闘結果](#戦闘結果) |

- 名前の前の `[ ]` はクランタグ、左端の色付きの線は分艦隊です (同じ色が同じ分艦隊)。見出しの `DIV` には、分艦隊ごとの人数が出ます。
- 自分の行は名前がアンバー色になります。通算勝率が 60% 以上 (500 戦以上) のプレイヤーは、行全体が紫で強調されます。
- 戦績を非公開にしているプレイヤーには目のアイコン、取得に失敗したプレイヤーには警告のアイコンが付きます。
- 列見出しをクリックすると並べ替え、もう一度で逆順、3 回目で解除です。

#### 戦闘結果

戦闘が終わってリプレイの解析が済むと、一覧の右側に BATTLE RESULT が加わります。数値にマウスを乗せると内訳が表示されます。

<img src="docs/images/result-columns-plain.png" width="49%" alt="戦闘結果の列"> <img src="docs/images/result-columns.png" width="49%" alt="戦闘結果の列 (内訳を表示)">

| 列 | 内容 | ホバーで表示 |
| --- | --- | --- |
| 生存 | 生存 / 撃沈 | 生存時間と沈没理由 |
| 与ダメ・被ダメ・潜在ダメ | 与ダメージ・被ダメージ・潜在ダメージ | 主砲・魚雷・火災などの内訳 |
| 観測 | 観測ダメージ | — |
| キル | 撃沈数 | そのほかのリボン |
| XP | 基礎経験値 | — |

BATTLE RESULT が出ている間は CAREER TOTAL の一部の列が畳まれ、見出しの `+4 ››` で展開できます。撃沈されたプレイヤーの行は暗く表示されます。

## 戦績フィルタ

<img src="docs/images/dialog-filters.png" width="520" alt="戦績フィルタ">

ヘッダーの FILTERS から、CAREER TOTAL とチーム比較の集計条件を変えられます。

| 項目 | 選択肢 |
| --- | --- |
| BATTLE TYPE | PVP (ランダム戦) / RANK (ランク戦) |
| PLATOON | ALL / SOLO / DIV2 / DIV3 |
| TIER RANGE | T1〜T11 |
| SHIP TYPE | DD / CA / BB / CV / SS |

**AUTO MODE** を有効にした項目は、表示中の戦闘に合わせて自動で切り替わります。

| 項目 | AUTO のときの条件 |
| --- | --- |
| BATTLE TYPE | ランク戦なら RANK、それ以外は PVP |
| TIER RANGE | その戦闘の Tier 帯 |
| SHIP TYPE | 各プレイヤーがいま乗っている艦種 |

<img src="docs/images/filters-auto-chips.png" width="200" alt="AUTO が有効なときの FILTERS ボタン">

AUTO が有効な項目は、FILTERS ボタン上でアンバー色になります。

## 戦績推移

<img src="docs/images/stats-progression-panel.png" width="272" alt="戦績推移パネル">

自分の戦績の推移です。上部のタブで集計期間 (1M = 1 か月 / 7D = 7 日 / 24H = 24 時間) を切り替えます。**DETAIL ANALYSIS** を押すと詳細が開きます。

![詳細分析](docs/images/dialog-detail-analysis.png)

| 設定 | 内容 |
| --- | --- |
| CONDITIONS | 戦闘種別・分艦隊・Tier・期間・艦種・国籍・艦艇で絞り込み |
| INDICATORS | 勝率 / 平均ダメージ / 平均撃沈数 / K/D / 生存率 / 平均観測ダメージ / 主砲命中率 / 魚雷命中率 / 平均占領ポイント |
| BASE | SESSION = 選んだ期間内の戦闘だけで集計 / CUMULATIVE = それまでの通算に積み上げて集計 |
| VIEW | CHART = グラフ / LIST = 戦闘ごとの一覧 |

LIST では、`#` がリンクになっている行をクリックすると、その戦闘の表示へ移動できます。

<details>
<summary>LIST 表示を見る</summary>
<br>
<img src="docs/images/dialog-detail-analysis-list.png" alt="詳細分析の一覧表示">
</details>

## 戦績ウィジェット

<img src="docs/images/widget-horizontal.png" alt="戦績ウィジェット (横長)">

メイン画面とは別に開ける小さなウィンドウです。ゲームの横に置いたり、配信に載せたりできます。サイドバー下部か戦闘ヘッダーのボタンで開閉します。

- アプリを起動してからの対人戦 (ランダム・ランク・クラン・ブロール) の戦闘数、勝敗、勝率、平均ダメージを表示します。**RESET** を押すと、そこから数え直します。
- 勝率と平均ダメージの下には、ランダム戦の通算との差が出ます。連勝・連敗も表示されます。
- ◆ は直近の勝敗です。クリックすると、艦艇・マップ・ダメージ・撃沈数つきの戦闘履歴が開きます。
- 操作ボタンで、横長 / 縦長の切り替えと、最前面への固定ができます。ウィンドウの端をドラッグすると大きさを変えられます。
- 配信ソフトのウィンドウキャプチャでは「XVM-LS Widget」を選びます。

<img src="docs/images/widget-vertical-log.png" width="760" alt="戦績ウィジェット (縦長) と戦闘履歴">

最前面への固定は、ゲームの画面モードが「全画面ウィンドウ」以外だとゲームの手前に出ないことがあります。

## レイアウト編集

サイドバー下部のボタンから編集モードに入ると、メイン画面を好みに合わせて調整できます。

![レイアウト編集](docs/images/layout-edit.png)

- 各ブロックの **OMIT** で非表示に、**RESTORE** で元に戻します。対象は、戦闘ヘッダー、チーム比較の円グラフと比較表、戦績推移、味方・敵のプレイヤー一覧です。
- プレイヤー一覧は、**TEXT** で文字サイズ、**ROW** で行の高さを変えられます。**FOLD** は、戦闘結果を表示するときに列を畳むかどうかの切り替えです。
- **COMMIT** か Esc キーで編集を終えます。変更はすぐに保存されます。

<img src="docs/images/layout-edit-omitted.png" alt="非表示にしたブロック">

## データの管理

戦闘データは 2 段階で保存されます。

- **詳細データ** — 画面の表示に使う完全なデータ。「詳細戦闘データの最大保持数」を超えると、古いものからアーカイブされます。
- **アーカイブ** — 戦績推移用の最小データ。「戦闘データの最大保持数」を超えると、古いものから削除されます。

残したい戦闘は、Battle Logs の鍵で保護してください。

### まとめて整理する

<img src="docs/images/dialog-deletion.png" width="560" alt="戦闘データ管理">

サイドバー下部の「戦闘データ管理」では、戦闘種別・分艦隊・艦種・Tier・期間で絞り込んだ戦闘を、まとめてアーカイブまたは削除できます。保護した戦闘は対象になりません。

**完全に削除したデータは元に戻せません。** 迷ったら「詳細データをアーカイブ」を使ってください。

## 設定

サイドバー下部の歯車から開きます。

- **基本設定** — Application ID、API リージョン、ゲームフォルダ、リプレイフォルダ、データの保持数。変更すると、保存時にアプリが再起動します。
- **言語と表示** — 言語 (日本語 / English)、表示スケール、レイアウト編集、戦績ウィジェットの向きと通算との比較、自分の行のハイライト。
- **チーム比較** — 戦績がないプレイヤー (非公開・取得失敗 / Bot / フィルタに合う戦績が 0 戦) を、平均勝率に何 % として含めるか、含めないか。
- **プライバシー** — プレイヤー名のマスク。味方と敵の名前を `------` に置き換えます。配信やスクリーンショットの共有に向いています。

<details>
<summary>設定画面を見る</summary>
<br>
<img src="docs/images/dialog-settings.png" alt="設定">
</details>

## アップデート

XVM-LS は、起動時と起動中 1 時間ごとに新しいバージョンを確認します。見つかると画面右下に通知が出て、サイドバー下部に更新ボタンが表示されます。

<img src="docs/images/update-notice.png" width="660" alt="更新ボタンと通知">

通知の「詳細」か更新ボタンから更新内容を確認し、「今すぐ更新」を押します。ダウンロードが終わるとアプリが一度終了し、インストール後に自動で再起動します。設定と戦闘データは引き継がれます。更新中は画面が閉じるので、戦闘の合間に行ってください。

<img src="docs/images/dialog-update.png" width="460" alt="更新ダイアログ">

<details>
<summary><b>v0.1.3 以前から更新する場合 / アプリ内で更新できない場合</b></summary>
<br>

[Releases](https://github.com/bamiyan/XVM-LS/releases/latest) から最新版のセットアップファイルをダウンロードして実行します。v0.1.3 以前をお使いの場合は、この方法で一度更新すると、以降はアプリ内で更新できます。

インストール済みの環境でセットアップを実行すると、次の画面が表示されます。**どちらを選んでも更新できます。**

<img src="docs/images/update-installer-menu.png" width="480" alt="セットアップの選択画面">

| 選択肢 | 動作 |
| --- | --- |
| Add/Reinstall components | 上書きインストールします。通常はこちらを選びます |
| Uninstall XVM-LS | いったんアンインストールしてから、インストールし直します |

Uninstall を選ぶ場合、アンインストール画面の「Delete the application data」にチェックを入れると、保存済みの戦闘データと設定が**すべて削除**されます。データを引き継ぐときは、チェックを入れないでください。

<img src="docs/images/update-uninstall-options.png" width="480" alt="アンインストール時のオプション">

</details>

## 困ったときは

<details>
<summary><b>戦闘が表示されない</b></summary>

- World of Warships のリプレイ保存が有効か確認してください。
- 設定のゲームフォルダとリプレイフォルダが、実際のフォルダを指しているか確認してください。
- XVM-LS を起動した状態で、戦闘を始めてください。

</details>

<details>
<summary><b>戦績が表示されない</b></summary>

- Application ID と API リージョンが正しいか確認してください。
- インターネット接続を確認してください。Wargaming 側で一時的に取得できないこともあります。
- 戦績フィルタの条件を狭くしすぎていないか確認してください。

</details>

<details>
<summary><b>戦闘後の結果が追加されない</b></summary>

- 戦闘終了後に `.wowsreplay` ファイルが保存されているか確認してください。
- 反映まで少し時間がかかることがあります。
- ゲームのアップデート直後は、XVM-LS の更新が必要な場合があります。

</details>

<details>
<summary><b>「リプレイ監視が停止しました」と表示される</b></summary>
<br>
<img src="docs/images/runtime-stopped-banner.png" width="820" alt="監視停止のバナー">

「監視を再起動」を押すと再開できます。繰り返し表示される場合は、アプリを再起動してください。

</details>

<details>
<summary><b>設定が初期化された、または補正されたと通知される</b></summary>

設定ファイルが壊れていた場合、XVM-LS は初期設定に戻して起動します。元のファイルは退避され、通知に退避先が表示されます。不正な設定値が見つかった場合は、安全な値に自動で補正されます。

</details>

<details>
<summary><b>起動に失敗する</b></summary>

Application ID とフォルダの設定を確認し、設定し直してからアプリを再起動してください。エラー通知に「エラーID」が表示された場合は、問い合わせの際に添えると調査がスムーズです。

</details>

## 注意事項とライセンス

- XVM-LS は Wargaming.net と提携していない**非公式アプリ**です。Wargaming.net により承認・後援・保証されたものではありません。World of Warships、Wargaming.net および関連するゲームデータ・画像・商標は、Wargaming.net の所有物です。
- 表示される戦績は、Wargaming Public API と、ローカルの World of Warships のリプレイ・ゲームファイルに基づきます。API の仕様、通信状態、プレイヤーの非公開設定、戦闘種別によっては、一部のデータを取得できない場合があります。
