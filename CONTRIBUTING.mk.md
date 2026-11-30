# Придонесување — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · **Македонски** · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Верзија: 0.2.1 · Последно ажурирање: 2026-11-20

1. Направете fork на ова складиште.
2. Копирајте го `data/calendars/example.json` во `data/calendars/` и уредете го.
3. Извршете `python scripts/validate.py`.
4. Отворете pull request — придонесите на податоци не бараат програмирање.

## Правила

- Еден внес = една датотека.
- Секогаш наведете извор.
- Придонесувајте само материјал што законски смеете да го споделите (без копиран текст заштитен со авторски права).
- Бидете љубезни: видете го Кодексот на однесување.

## Додавање додаток за календар

1. Додајте `data/calendars/<id>.json` (шемата е во `schema.json`) и извршете `python scripts/validate.py`.
2. Напишете `plugins/<id>.js` како ES-модул (синтакса ES2017, без import-и) што извезува `id`, `fields` и:
   - `toJD(...fields)`: јулијанскиот ден во 0 ч UT на датумот, или `NaN` ако датумот не постои или е надвор од опсегот;
   - `fromJD(jd)`: објект со истите полиња (бројчаните полиња се `NaN` надвор од поддржаниот опсег);
   - `format(date, L)`: низата за прикажување; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` и `L.list(key)` доаѓаат од интерфејсот;
   - незадолжително `monthList(year, L)` → `[{v, n}]` и `monthTitle(year, month, leap, L)`.
3. Додајте го id во `ORDER` и `GROUPS` во `src/engine.mjs`, и текстовите `cal_<id>`, `reg_<id>` и `rule_<id>` на сите осум јазици во `src/i18n.mjs`.
4. Напишете тестови во `test/`: повратни претворања на долг опсег и познати датуми од наведен извор; извршете `npm test`.
5. Извршете `node scripts/build.mjs` и комитирајте го регенерираниот `index.html` заедно со `src/`.
