# Допринос — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · **Српски** · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Version: 0.2.1 · Last updated: 2026-11-20

1. Направите fork овог репозиторијума.
2. Копирајте `data/calendars/example.json` у `data/calendars/` и уредите га.
3. Покрените `python scripts/validate.py`.
4. Отворите pull request — доприноси подацима не захтевају програмирање.

## Правила

- Један унос = једна датотека.
- Увек наведите извор.
- Доприносите само материјал који можете законито да делите (без копираног текста заштићеног ауторским правима).
- Будите љубазни: видети Кодекс понашања.

## Додавање додатка за календар

1. Додајте `data/calendars/<id>.json` (шема у `schema.json`) и покрените `python scripts/validate.py`.
2. Напишите `plugins/<id>.js` као ES модул (ES2017 синтакса, без увоза) који извози `id`, `fields` и:
   - `toJD(...fields)`: јулијански дан у 0h UT за тај датум, или `NaN` ако датум не постоји или је ван опсега;
   - `fromJD(jd)`: објекат са истим пољима (нумеричка поља су `NaN` ван подржаног опсега);
   - `format(date, L)`: ниска за приказ; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` и `L.list(key)` долазе из интерфејса;
   - опционо `monthList(year, L)` → `[{v, n}]` и `monthTitle(year, month, leap, L)`.
3. Додајте id у `ORDER` и `GROUPS` у `src/engine.mjs`, и текстове `cal_<id>`, `reg_<id>` и `rule_<id>` на свих осам језика у `src/i18n.mjs`.
4. Напишите тестове у `test/`: повратна конверзија на дугом опсегу и познати датуми из наведеног извора; покрените `npm test`.
5. Покрените `node scripts/build.mjs` и комитујте поново генерисан `index.html` заједно са `src/`.
