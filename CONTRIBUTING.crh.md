# Hisse qoşuv — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · **Qırımtatarca** · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Versiya: 0.2.1 · Soñki yañartuv: 2026-11-20

1. Bu repozitoriyni fork et.
2. `data/calendars/example.json`'nı `data/calendars/` içine köçür ve tüzet.
3. `python scripts/validate.py` çalıştır.
4. Pull request aç — malümat hisselerine kodlamaq kerek degil.

## Qaideler

- Bir kirdi = bir dosye.
- Er vaqıt çeşmeni köster.
- Yalıñız qanuniy paylaşa bilgen materialnı qoş (köçürilgen telif aqlı metin yoq).
- Yahşı ol: Davranış qaidelerine bak.

## Takvim plugin'i qoşmaq

1. `data/calendars/<id>.json` qoş (şema `schema.json` içinde) ve `python scripts/validate.py` çalıştır.
2. `plugins/<id>.js`'ni `id`, `fields` ve aşağıdakilerni ihraç etken ES modul (ES2017 sintaksisi, import yoq) olaraq yaz:
   - `toJD(...fields)`: tarihniñ 0h UT'sindeki Julian Day, yaki tarih yoq yaki aralıqtan tışqarı olsa `NaN`;
   - `fromJD(jd)`: aynı saalı obyekt (sanlı saalar desteklengen aralıqtan tışta `NaN` ola);
   - `format(date, L)`: körsetilgen satır; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` ve `L.list(key)` interfeysten kele;
   - ihtiyariy olaraq `monthList(year, L)` → `[{v, n}]` ve `monthTitle(year, month, leap, L)`.
3. id'ni `src/engine.mjs` içindeki `ORDER` ve `GROUPS`'qa, ve `cal_<id>`, `reg_<id>` ve `rule_<id>` metinlerini `src/i18n.mjs` içinde sekiz tilniñ cümlesine qoş.
4. `test/` içinde sınavlar yaz: uzun aralıqta round-trip'ler ve keltirilgen çeşmeden belli tarihler; `npm test` çalıştır.
5. `node scripts/build.mjs` çalıştır ve yañıdan yaratılğan `index.html`'ni `src/` ile bile commit et.
