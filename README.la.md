# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

Versio: 0.2.1 · Ultimo renovatum: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlas et conversor calendariorum mundi, unum additamentum (plugin) pro singulis calendariis.

Sine mercatura (trade-free): sine vestigatione, sine publicitate, sine rationibus, sine rete operatur.

## Status

Alpha, usui apta: conversor, species mensis, notae Romenicae de diebus et atlas in uno `index.html` operantur (aperi eum sine rete, sine servitore). Undecim calendaria ut additamenta cum probationibus perfecta sunt; termini infra enumerantur.

## Quid faciat

- Diem in quolibet calendario inscribe et eundem diem in omnibus aliis vide: Gregoriano, Iuliano, Iuliano emendato (Milanković), Hebraico, Hegirae (tabulari), Persico (Hegirae solari), Coptico, Aethiopico, Sinico lunisolari (cum mensibus intercalaribus), Maya (Long Count, Tzolk’in, Haab’) et Marte Sol Date.
- Dies Iulianus, dies Iulianus modificatus, dies hebdomadis, hebdomas ISO, dies anni et dies a 1970-01-01.
- Species mensis cum altero calendario sub singulis diebus; diem preme ut eum convertas.
- Notae Romenicae: stilus vetus / stilus novus et differentia dierum, mutatio anni 1919 in Regno Vetere, nota de Transsilvania, Banatu et Bucovina, Pascha occidentale et orthodoxum.
- Termini solares Sinici et Novus Annus pro anno electo; atlas calendariorum ex `data/calendars/*.json` aedificatus.
- Interfacies octo linguis, themata obscurum et lucidum, per tabulam clavium pervia; sine rete, sine vestigatione.
- Ut applicatio installari potest et post primam visitationem sine rete praesto est cum per HTTPS praebetur (service worker paginam servat; nihil aliud conditur aut mittitur). Ex fasciculo deposito apertus eodem modo operatur, sine installatione.

## Quomodo operetur

- `plugins/<id>.js`: unum modulum ES pro singulis calendariis (`toJD`, `fromJD`, `format`, `fields`); pactum in `CONTRIBUTING.md` describitur.
- `src/engine.mjs` est logica pura (sine DOM); `src/ui.js`, `src/i18n.mjs` et `src/app.css` interfaciem continent.
- `node scripts/build.mjs` omnia in unum `index.html` componit (et `--check` verificat eum cum `src/` congruere).
- `npm test` probationes agit: conversiones ultro citroque per longa spatia, dies historicos notos et custodias extra terminos. Evolutio Node.js 24 vel recentius requirit; ipsa pagina tantum navigatrum cum ES2017 requirit.
- `manifest.webmanifest`, `sw.js` et icones a `node scripts/build.mjs` per instrumentarium commune (`pwa` in `src/app.json`) producuntur; `--check` ea quoque verificat, et `npm test` inspicit ut manifestum, versio service worker et CSP cum pagina congruant.

## Termini, aperte dicti

- Calendarium Hegirae est TABULARE (arithmeticum); observatum vel Umm al-Qura uno vel duobus diebus differre potest. Ante annum 1 AH nullum eventum praebet.
- Calendarium Persicum astronomice computatur (aequinoctium secundum Meeus, meridies Teheranensis) pro annis Gregorianis 1001–2999; extra hoc spatium nullum eventum praebet.
- Calendarium Sinicum tempore Pechinensi utitur (tempus medium locale ante 1929) et cum 26 diebus Novi Anni (1984–2034) et 21 mensibus intercalaribus (1984–2039) comparatum est; ante 1645 est extensio proleptica, non historia officialis; extra annos Gregorianos −1999 ad 3000 nullum eventum praebet.
- Calendarium Maya correlatione GMT (584283) utitur; aliae correlationes in litteris exstant. Calendarium Hebraicum est arithmeticum (ab anno 1).
- Mars Sol Date pro hora 00:00 UT diei electi monstratur; ΔT polynomiis approximatur (error infra minutum pro annis 1600–2100; incertitudo extra hoc spatium crescit).
- Dies receptionis calendarii Gregoriani extra Romeniam non includuntur; ii qui “unverified” notantur in fontibus primariis confirmandi sunt.

## Contribue in 5 minutis

1. Hoc repositorium furca (fork).
2. Exscribe `data/calendars/example.json` in `data/calendars/` et eum muta.
3. Age `python scripts/validate.py`.
4. Aperi pull request — contributiones datorum programmationem non requirunt.
5. Ut calendarium addas, scribe `plugins/<id>.js` et eius probationes, deinde age `npm test` et `node scripts/build.mjs` (vide `CONTRIBUTING.md`).

## Bona prima negotia

Vide `ISSUES_GOOD_FIRST.md` pro negotiis paratis.

## Licentia

Codex: MIT. Data contributa: fontem indica; sub eadem licentia eduntur nisi fasciculus aliter dicit.

## Auxilium

Si hoc propositum tibi utile est, potes [mihi capulum emere](https://buymeacoffee.com/echo.of.the.strings).

## Contribuentes

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Te ipsum adde per `@all-contributors please add @you for data` in tuo pull request.
