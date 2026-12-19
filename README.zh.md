# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **中文**

版本：0.2.1 · 最后更新：2026-11-22

🌐 https://calendarium.chiuta.ro

> 世界历法的图集与转换器，每种历法对应一个插件。

Trade-free：无跟踪，无广告，无账户，可离线使用。

## 状态

Alpha 版，可用：转换器、月视图、罗马尼亚日期说明和图集都在单个 `index.html` 文件中运行（可离线打开，无需服务器）。已有十一种历法以插件形式实现并附有测试；局限性列于下文。

## 功能

- 在任意历法中输入日期，即可在所有其他历法中查看同一天：格里高利历、儒略历、修订儒略历（Milanković）、希伯来历、伊斯兰历（表格式）、波斯历（太阳伊斯兰历）、科普特历、埃塞俄比亚历、中国农历（含闰月）、玛雅历（长纪历、Tzolk’in、Haab’）以及火星太阳日日期。
- 儒略日、修订儒略日、星期几、ISO 周、一年中的第几天，以及自 1970-01-01 起的天数。
- 月视图在每一天下方显示第二种历法；点击某一天即可转换。
- 罗马尼亚相关说明：旧式 / 新式及天数差、旧王国 1919 年的历法转换、关于特兰西瓦尼亚、巴纳特和布科维纳的说明、西方复活节与东正教复活节。
- 所选年份的中国节气与新年；由 `data/calendars/*.json` 构建的历法图集。
- 八种语言的界面，深色与浅色主题，支持键盘操作；无网络请求，无跟踪。
- 可作为应用安装，通过 HTTPS 提供时首次访问后即可离线使用（service worker 会保存页面；不会存储或发送其他任何内容）。从下载的文件中打开时同样可用，无需安装。

## 工作原理

- `plugins/<id>.js`：每种历法一个 ES 模块（`toJD`、`fromJD`、`format`、`fields`）；约定在 `CONTRIBUTING.md` 中说明。
- `src/engine.mjs` 是纯逻辑（不含 DOM）；`src/ui.js`、`src/i18n.mjs` 和 `src/app.css` 负责界面。
- `node scripts/build.mjs` 将所有内容组装成单个 `index.html`（`--check` 会验证它与 `src/` 一致）。
- `npm test` 运行测试：长区间的往返转换、已知的历史日期以及超出范围的防护。开发需要 Node.js 24 或更高版本；页面本身只需要支持 ES2017 的浏览器。
- `manifest.webmanifest`、`sw.js` 和图标由 `node scripts/build.mjs` 通过共享工具包（`src/app.json` 中的 `pwa`）生成；`--check` 也会验证它们，`npm test` 会检查清单、service worker 版本和 CSP 是否与页面一致。

## 局限性，直言不讳

- 伊斯兰历采用的是表格式（算术）历法；观测历或 Umm al-Qura 历法可能相差 1–2 天。伊斯兰历元年之前不给出结果。
- 波斯历按天文方法计算（Meeus 春分点，德黑兰正午），适用于格里高利历 1001–2999 年；超出此范围不给出结果。
- 中国历法使用北京时间（1929 年之前为当地平均时），并已对照 26 个新年日期（1984–2034）和 21 个闰月（1984–2039）进行检验；1645 年之前是回溯性的推算延伸，并非官方历史；格里高利历 −1999 年至 3000 年之外不给出结果。
- 玛雅历使用 GMT 对应关系（584283）；文献中还有其他对应关系。希伯来历采用的是算术历法（自第 1 年起）。
- 火星太阳日日期按所选日期的 00:00 UT 显示；ΔT 用多项式近似（1600–2100 年误差小于一分钟；超出此范围不确定性增大）。
- 不包含罗马尼亚以外地区采用格里高利历的日期；标注为“未经验证”的日期必须在原始资料中确认。

## 5 分钟参与贡献

1. Fork 此仓库。
2. 将 `data/calendars/example.json` 复制到 `data/calendars/` 并进行编辑。
3. 运行 `python scripts/validate.py`。
4. 提交拉取请求——数据贡献无需编写代码。
5. 要添加历法，请编写 `plugins/<id>.js` 及其测试，然后运行 `npm test` 和 `node scripts/build.mjs`（参见 `CONTRIBUTING.md`）。

## 适合新手的任务

现成的任务请参阅 `ISSUES_GOOD_FIRST.md`。

## 许可证

代码：Apache-2.0。贡献的数据：请注明来源；除非文件另有说明，否则以相同许可证发布。

## 支持

如果这个项目对您有用，可以[请我喝杯咖啡](https://buymeacoffee.com/echo.of.the.strings)。

## 贡献者

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

请在您的拉取请求中使用 `@all-contributors please add @you for data` 添加自己。
