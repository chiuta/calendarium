# Contributing — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · **Romani čhib** · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Version: 0.2.1 · Paluni aktualizacija: 2026-11-20

1. Kerel fork le kava repositoryosko.
2. Kopiin `data/calendars/example.json` ando `data/calendars/` thaj paruv les.
3. Startin `python scripts/validate.py`.
4. Ušťar jekh pull request — e data kontribucije na mangen kod.

## Pravilurja

- Jekh entry = jekh file.
- Ni kana na bistrav jekh izvor.
- Kontribuin samo material so šaj te ažutines legalo (bi kopiime text le autorsko hakaja).
- Ker lačho: dikh o Code of Conduct.

## Sar te thos jekh kalendaro plugin

1. Thov `data/calendars/<id>.json` (schema ando `schema.json`) thaj startin `python scripts/validate.py`.
2. Pišin `plugins/<id>.js` sar jekh ES modulo (ES2017 syntax, bi imports) so eksportil `id`, `fields` thaj:
   - `toJD(...fields)`: o Julian Day ko 0h UT le datumoskoro, vaj `NaN` te o datum na si vaj si avri katar o raxo;
   - `fromJD(jd)`: jekh object le ista ćhetenca (e numerike ćheta si `NaN` avri katar o supportuime raxo);
   - `format(date, L)`: o display string; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` thaj `L.list(key)` aven katar o interface;
   - opcionalno `monthList(year, L)` → `[{v, n}]` thaj `monthTitle(year, month, leap, L)`.
3. Thov o id ando `ORDER` thaj `GROUPS` ando `src/engine.mjs`, thaj e textura `cal_<id>`, `reg_<id>` thaj `rule_<id>` ando sa o oxto čhiba ando `src/i18n.mjs`.
4. Pišin testurja ando `test/`: round tripurja pe jekh lungo raxo thaj džandine datumura katar jekh anavdo izvor; startin `npm test`.
5. Startin `node scripts/build.mjs` thaj kerel commit le regenerime `index.html` jekhe le `src/`.
