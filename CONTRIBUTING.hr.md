# Doprinos — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · **Hrvatski** · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Version: 0.2.1 · Last updated: 2026-11-20

1. Forkajte ovaj repozitorij.
2. Kopirajte `data/calendars/example.json` u `data/calendars/` i uredite ga.
3. Pokrenite `python scripts/validate.py`.
4. Otvorite pull request — doprinosi podacima ne zahtijevaju programiranje.

## Pravila

- Jedan unos = jedna datoteka.
- Uvijek navedite izvor.
- Doprinosite samo materijal koji smijete zakonito dijeliti (bez kopiranog teksta zaštićenog autorskim pravom).
- Budite ljubazni: vidi Kodeks ponašanja.

## Dodavanje dodatka za kalendar

1. Dodajte `data/calendars/<id>.json` (shema u `schema.json`) i pokrenite `python scripts/validate.py`.
2. Napišite `plugins/<id>.js` kao ES modul (sintaksa ES2017, bez importa) koji izvozi `id`, `fields` i:
   - `toJD(...fields)`: julijanski dan u 0 h UT za taj datum, ili `NaN` ako datum ne postoji ili je izvan raspona;
   - `fromJD(jd)`: objekt s istim poljima (numerička polja su `NaN` izvan podržanog raspona);
   - `format(date, L)`: niz za prikaz; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` i `L.list(key)` dolaze iz sučelja;
   - neobvezno `monthList(year, L)` → `[{v, n}]` i `monthTitle(year, month, leap, L)`.
3. Dodajte id u `ORDER` i `GROUPS` u `src/engine.mjs`, a tekstove `cal_<id>`, `reg_<id>` i `rule_<id>` na svih osam jezika u `src/i18n.mjs`.
4. Napišite testove u `test/`: povratne pretvorbe preko dugog raspona i poznati datumi iz navedenog izvora; pokrenite `npm test`.
5. Pokrenite `node scripts/build.mjs` i commitajte regenerirani `index.html` zajedno sa `src/`.
