# Kontribut — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · **Shqip** · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Versioni: 0.2.1 · Përditësuar së fundi: 2026-11-20

1. Bëni fork të këtij repozitori.
2. Kopjoni `data/calendars/example.json` te `data/calendars/` dhe redaktojeni.
3. Ekzekutoni `python scripts/validate.py`.
4. Hapni një pull request — kontributet me të dhëna nuk kërkojnë programim.

## Rregullat

- Një hyrje = një skedar.
- Citoni gjithmonë një burim.
- Kontribuoni vetëm material që mund ta ndani ligjërisht (pa tekst të kopjuar me të drejta autori).
- Jini të sjellshëm: shihni Kodin e Sjelljes.

## Shtimi i një shtojce kalendari

1. Shtoni `data/calendars/<id>.json` (skema te `schema.json`) dhe ekzekutoni `python scripts/validate.py`.
2. Shkruani `plugins/<id>.js` si modul ES (sintaksë ES2017, pa import) që eksporton `id`, `fields` dhe:
   - `toJD(...fields)`: Dita Juliane në orën 0 UT të datës, ose `NaN` nëse data nuk ekziston ose është jashtë diapazonit;
   - `fromJD(jd)`: një objekt me të njëjtat fusha (fushat numerike janë `NaN` jashtë diapazonit të mbështetur);
   - `format(date, L)`: vargu i shfaqjes; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` dhe `L.list(key)` vijnë nga ndërfaqja;
   - opsionalisht `monthList(year, L)` → `[{v, n}]` dhe `monthTitle(year, month, leap, L)`.
3. Shtoni id-në te `ORDER` dhe `GROUPS` në `src/engine.mjs`, dhe tekstet `cal_<id>`, `reg_<id>` dhe `rule_<id>` në të tetë gjuhët te `src/i18n.mjs`.
4. Shkruani teste te `test/`: kthime mbi një diapazon të gjatë dhe data të njohura nga një burim i cituar; ekzekutoni `npm test`.
5. Ekzekutoni `node scripts/build.mjs` dhe bëni commit `index.html` të rigjeneruar bashkë me `src/`.
