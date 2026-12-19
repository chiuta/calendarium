# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · **日本語** · [한국어](README.ko.md) · [中文](README.zh.md)

バージョン: 0.2.1 · 最終更新: 2026-11-22

🌐 https://calendarium.chiuta.ro

> 世界の暦のアトラス兼変換ツールです。暦ごとに1つのプラグインを用意しています。

Trade-free: トラッキングなし、広告なし、アカウントなし、オフラインで動作します。

## ステータス

アルファ版ですが、利用できます。変換ツール、月表示、ルーマニアの日付に関するメモ、そしてアトラスは、1つの `index.html` ファイルの中で動作します（サーバー不要で、オフラインのまま開けます）。11の暦がテスト付きのプラグインとして実装されています。制限事項は下記に記載しています。

## できること

- 任意の暦で日付を入力すると、ほかのすべての暦で同じ日を確認できます。対応する暦は、グレゴリオ暦、ユリウス暦、改良ユリウス暦（Milanković）、ヘブライ暦、ヒジュラ暦（表計算式）、ペルシア暦（太陽ヒジュラ暦）、コプト暦、エチオピア暦、中国の太陰太陽暦（閏月あり）、マヤ暦（長期暦、Tzolk’in、Haab’）、そして火星のソル日付です。
- ユリウス日、修正ユリウス日、曜日、ISO 週番号、年内通算日、1970-01-01 からの経過日数。
- 各日の下に第2の暦を表示する月表示。日をクリックするとその日を変換できます。
- ルーマニア向けのメモ: 旧様式 / 新様式と日数の差、旧王国における1919年の切り替え、トランシルヴァニア・バナト・ブコヴィナについての注記、西方教会と正教会の復活祭。
- 選択した年の中国の節気と新年、そして `data/calendars/*.json` から構築された暦のアトラス。
- 8言語のインターフェース、ダークテーマとライトテーマ、キーボード操作に対応。ネットワーク通信なし、トラッキングなし。
- アプリとしてインストールでき、HTTPS で配信されている場合は初回訪問後にオフラインで利用できます（service worker がページを保持し、それ以外は何も保存・送信されません）。ダウンロードしたファイルから開いた場合も、インストールせずに同じように動作します。

## 仕組み

- `plugins/<id>.js`: 暦ごとに1つの ES モジュール（`toJD`、`fromJD`、`format`、`fields`）。取り決めは `CONTRIBUTING.md` に記載されています。
- `src/engine.mjs` は純粋なロジック（DOM なし）です。`src/ui.js`、`src/i18n.mjs`、`src/app.css` がインターフェースを担当します。
- `node scripts/build.mjs` はすべてを1つの `index.html` にまとめます（`--check` はそれが `src/` と一致することを検証します）。
- `npm test` はテストを実行します。長い範囲での往復変換、既知の歴史的な日付、範囲外のガードを確認します。開発には Node.js 24 以降が必要です。ページ自体に必要なのは ES2017 対応のブラウザだけです。
- `manifest.webmanifest`、`sw.js`、アイコンは、共通キット（`src/app.json` の `pwa`）を通じて `node scripts/build.mjs` が生成します。`--check` はこれらも検証し、`npm test` はマニフェスト、service worker のバージョン、CSP がページと一致していることを確認します。

## 制限事項（率直にお伝えします）

- ヒジュラ暦は表計算式（算術式）のものです。観測式や Umm al-Qura 暦とは 1–2 日ずれることがあります。ヒジュラ暦1年より前は結果を返しません。
- ペルシア暦は、グレゴリオ暦の 1001–2999 年について天文学的に計算されます（Meeus 式の春分、テヘランの正午）。この範囲外では結果を返しません。
- 中国暦は北京時間（1929年より前は地方平均時）を使用し、26件の新年の日付（1984–2034）と21件の閏月（1984–2039）に照らして検証されています。1645年より前は公式の歴史ではなく、遡及的な拡張です。グレゴリオ暦の −1999 年から 3000 年の範囲外では結果を返しません。
- マヤ暦は GMT 相関（584283）を使用します。文献には他の相関も存在します。ヘブライ暦は算術式のものです（1年から）。
- 火星のソル日付は、選択した日付の 00:00 UT について表示されます。ΔT は多項式で近似しています（1600–2100 年は誤差1分未満。この範囲外では不確かさが大きくなります）。
- ルーマニア以外でのグレゴリオ暦の採用日は含まれていません。「未確認」と記された日付は、一次資料で確認する必要があります。

## 5分で貢献する

1. このリポジトリをフォークします。
2. `data/calendars/example.json` を `data/calendars/` にコピーして編集します。
3. `python scripts/validate.py` を実行します。
4. プルリクエストを開きます。データの貢献にコーディングは不要です。
5. 暦を追加するには、`plugins/<id>.js` とそのテストを書き、`npm test` と `node scripts/build.mjs` を実行します（`CONTRIBUTING.md` を参照）。

## 最初の一歩に向いた課題

すぐに取り組める課題は `ISSUES_GOOD_FIRST.md` を参照してください。

## ライセンス

コード: Apache-2.0。提供されたデータ: 出典を明記してください。ファイルに別段の記載がない限り、同じライセンスで公開されます。

## サポート

このプロジェクトがお役に立てましたら、[コーヒーを1杯おごって](https://buymeacoffee.com/echo.of.the.strings)いただけます。

## コントリビューター

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

プルリクエストに `@all-contributors please add @you for data` と書いて、自分自身を追加してください。
