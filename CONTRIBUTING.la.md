# Conferre — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · **Latina**

Version: 0.2.1 · Last updated: 2026-11-20

1. Hoc repositorium furca (fork).
2. `data/calendars/example.json` in `data/calendars/` copia et eum ede.
3. `python scripts/validate.py` curre.
4. Pull request aperi — contributiones datorum nullum codicem requirunt.

## Regulae

- Una res = unus fasciculus.
- Semper fontem cita.
- Solum materiam confer quam legitime communicare licet (nullus textus iure auctoris protectus exscriptus).
- Benignus esto: vide Codicem morum.

## Plugin kalendarii addere

1. `data/calendars/<id>.json` adde (schema in `schema.json`) et `python scripts/validate.py` curre.
2. `plugins/<id>.js` ut modulum ES scribe (syntaxis ES2017, sine importationibus) qui `id`, `fields` exportat et:
   - `toJD(...fields)`: Dies Iuliana ad 0h UT diei, vel `NaN` si dies non exstat vel extra ambitum est;
   - `fromJD(jd)`: obiectum cum eisdem campis (campi numerici sunt `NaN` extra ambitum sustentatum);
   - `format(date, L)`: catena ostensionis; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` et `L.list(key)` ex interfacie veniunt;
   - optionale `monthList(year, L)` → `[{v, n}]` et `monthTitle(year, month, leap, L)`.
3. id in `ORDER` et `GROUPS` in `src/engine.mjs` adde, et textus `cal_<id>`, `reg_<id>` et `rule_<id>` in omnibus octo linguis in `src/i18n.mjs`.
4. Probationes in `test/` scribe: circuitus per ambitum longum et dies noti ex fonte citato; `npm test` curre.
5. `node scripts/build.mjs` curre et `index.html` regeneratum cum `src/` committe.
