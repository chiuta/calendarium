# Kontribuado — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · **Esperanto** · [Latina](CONTRIBUTING.la.md)

Versio: 0.2.1 · Lasta ĝisdatigo: 2026-11-20

1. Forku ĉi tiun deponejon.
2. Kopiu `data/calendars/example.json` en `data/calendars/` kaj redaktu ĝin.
3. Rulu `python scripts/validate.py`.
4. Malfermu tirpeton (pull request) — datumaj kontribuoj ne bezonas programadon.

## Reguloj

- Unu ero = unu dosiero.
- Ĉiam citu fonton.
- Kontribuu nur materialon, kiun vi rajtas legale kunhavigi (neniu kopiita kopirajta teksto).
- Estu afabla: vidu la Kondutkodon.

## Aldoni kalendaran kromprogramon

1. Aldonu `data/calendars/<id>.json` (skemo en `schema.json`) kaj rulu `python scripts/validate.py`.
2. Skribu `plugins/<id>.js` kiel ES-modulon (sintakso ES2017, neniuj importoj), kiu eksportas `id`, `fields` kaj:
   - `toJD(...fields)`: la Julia Tago je 0h UT de la dato, aŭ `NaN` se la dato ne ekzistas aŭ estas ekster amplekso;
   - `fromJD(jd)`: objekto kun la samaj kampoj (nombraj kampoj estas `NaN` ekster la subtenata amplekso);
   - `format(date, L)`: la montra ĉeno; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` kaj `L.list(key)` venas de la interfaco;
   - laŭvole `monthList(year, L)` → `[{v, n}]` kaj `monthTitle(year, month, leap, L)`.
3. Aldonu la id al `ORDER` kaj `GROUPS` en `src/engine.mjs`, kaj la tekstojn `cal_<id>`, `reg_<id>` kaj `rule_<id>` en ĉiuj ok lingvoj en `src/i18n.mjs`.
4. Skribu testojn en `test/`: rondvojaĝoj super longa amplekso kaj konataj datoj el citita fonto; rulu `npm test`.
5. Rulu `node scripts/build.mjs` kaj enmetu la regeneritan `index.html` kune kun `src/`.
