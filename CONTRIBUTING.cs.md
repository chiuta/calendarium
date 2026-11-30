# Přispívání — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · **Čeština** · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Verze: 0.2.1 · Poslední aktualizace: 2026-11-20

1. Vytvořte fork tohoto repozitáře.
2. Zkopírujte `data/calendars/example.json` do `data/calendars/` a upravte jej.
3. Spusťte `python scripts/validate.py`.
4. Otevřete pull request — datové příspěvky nevyžadují programování.

## Pravidla

- Jeden záznam = jeden soubor.
- Vždy uveďte zdroj.
- Přispívejte jen materiálem, který smíte legálně sdílet (žádný zkopírovaný text chráněný autorským právem).
- Buďte laskaví: viz Kodex chování.

## Přidání pluginu kalendáře

1. Přidejte `data/calendars/<id>.json` (schéma v `schema.json`) a spusťte `python scripts/validate.py`.
2. Napište `plugins/<id>.js` jako modul ES (syntaxe ES2017, bez importů), který exportuje `id`, `fields` a:
   - `toJD(...fields)`: juliánské datum v 0 h UT daného data, nebo `NaN`, pokud datum neexistuje nebo je mimo rozsah;
   - `fromJD(jd)`: objekt se stejnými poli (číselná pole jsou mimo podporovaný rozsah `NaN`);
   - `format(date, L)`: zobrazovaný řetězec; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` a `L.list(key)` pocházejí z rozhraní;
   - volitelně `monthList(year, L)` → `[{v, n}]` a `monthTitle(year, month, leap, L)`.
3. Přidejte id do `ORDER` a `GROUPS` v `src/engine.mjs` a texty `cal_<id>`, `reg_<id>` a `rule_<id>` ve všech osmi jazycích do `src/i18n.mjs`.
4. Napište testy do `test/`: zpětné převody v dlouhém rozsahu a známá data z uvedeného zdroje; spusťte `npm test`.
5. Spusťte `node scripts/build.mjs` a odevzdejte (commit) znovu vygenerovaný `index.html` společně se `src/`.
