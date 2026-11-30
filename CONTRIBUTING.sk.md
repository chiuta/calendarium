# Prispievanie — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · **Slovenčina** · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Verzia: 0.2.1 · Posledná aktualizácia: 2026-11-20

1. Forknite tento repozitár.
2. Skopírujte `data/calendars/example.json` do `data/calendars/` a upravte ho.
3. Spustite `python scripts/validate.py`.
4. Otvorte pull request — príspevky dát nevyžadujú programovanie.

## Pravidlá

- Jeden záznam = jeden súbor.
- Vždy uveďte zdroj.
- Prispievajte iba materiálom, ktorý môžete legálne zdieľať (žiadny skopírovaný text chránený autorským právom).
- Buďte milí: pozri Kódex správania.

## Pridanie pluginu kalendára

1. Pridajte `data/calendars/<id>.json` (schéma v `schema.json`) a spustite `python scripts/validate.py`.
2. Napíšte `plugins/<id>.js` ako modul ES (syntax ES2017, bez importov), ktorý exportuje `id`, `fields` a:
   - `toJD(...fields)`: juliánsky deň o 0h UT daného dátumu, alebo `NaN`, ak dátum neexistuje alebo je mimo rozsahu;
   - `fromJD(jd)`: objekt s rovnakými poľami (číselné polia sú mimo podporovaného rozsahu `NaN`);
   - `format(date, L)`: zobrazovaný reťazec; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` a `L.list(key)` poskytuje rozhranie;
   - voliteľne `monthList(year, L)` → `[{v, n}]` a `monthTitle(year, month, leap, L)`.
3. Pridajte id do `ORDER` a `GROUPS` v `src/engine.mjs` a texty `cal_<id>`, `reg_<id>` a `rule_<id>` vo všetkých ôsmich jazykoch do `src/i18n.mjs`.
4. Napíšte testy v `test/`: spätné konverzie v dlhom rozsahu a známe dátumy z uvedeného zdroja; spustite `npm test`.
5. Spustite `node scripts/build.mjs` a commitnite znovu vygenerovaný `index.html` spolu so `src/`.
