# Допринос — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · **Русиньскый язык** · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Верзия: 0.2.1 · Остатня актуализация: 2026-11-20

1. Направ fork того репозиторию.
2. Копируй `data/calendars/example.json` до `data/calendars/` и уреджуй го.
3. Пущи `python scripts/validate.py`.
4. Отвор pull request — допринос даты нє потребує програмованє.

## Правила

- Єдно вношенє = єдна датотека.
- Все наведзце жридло.
- Додавайце лєм материял, хторий вам правно вольно дзелїц (без копированого авторско заштитеного тексту).
- Будзце добри: позри Кодекс поведзеня.

## Додаванє плаґіну календара

1. Додай `data/calendars/<id>.json` (схема у `schema.json`) и пущи `python scripts/validate.py`.
2. Напиши `plugins/<id>.js` як ES модул (синтакса ES2017, без імпортох), хтори експортує `id`, `fields` и:
   - `toJD(...fields)`: Юліянски дзень у 0 г UT за датум, або `NaN` кед датум не існує або є ван розпону;
   - `fromJD(jd)`: обєкт зоз истима полями (числови поля суть `NaN` ван подпераного розпону);
   - `format(date, L)`: шнурок за приказ; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` и `L.list(key)` приходза з интерфейсу;
   - опцийно `monthList(year, L)` → `[{v, n}]` и `monthTitle(year, month, leap, L)`.
3. Додай id до `ORDER` и `GROUPS` у `src/engine.mjs`, и тексти `cal_<id>`, `reg_<id>` и `rule_<id>` у вшитких осемох язикох до `src/i18n.mjs`.
4. Напиши тести у `test/`: round-trip над длугим розпоном и знати датуми з наведзеного жридла; пущи `npm test`.
5. Пущи `node scripts/build.mjs` и комитуй наново ґенеровану `index.html` заєдно зоз `src/`.
