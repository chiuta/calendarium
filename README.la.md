# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina** · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versio: 0.2.1 · Novissime renovatum: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlas et conversor kalendariorum mundi, unum plugin pro quoque kalendario.

Trade-free: sine vestigatione, sine praeconiis, sine rationibus, sine nexu operatur.

## Status

Alpha, usui apta: conversor, species mensis, notae de datis Romaniae et atlas in fasciculo unico `index.html` operantur (aperi eum sine nexu, sine servitro). Undecim kalendaria ut plugin cum probationibus effecta sunt; limites infra enumerantur.

## Quid faciat

- Datam in quovis kalendario scribe et eundem diem in omnibus aliis vide: Gregorianum, Iulianum, Iulianum emendatum (Milanković), Hebraicum, Hegirae (tabulare), Persicum (Hegirae solare), Copticum, Aethiopicum, Sinicum lunisolare (cum mensibus intercalaribus), Maya (Numeratio Longa, Tzolk’in, Haab’) et Data Sol Martis.
- Dies Iulianus, Dies Iulianus modificatus, dies hebdomadis, hebdomas ISO, dies anni et dies a 1970-01-01.
- Species mensis cum altero kalendario sub quoque die; diem preme ut convertatur.
- Notae Romaniae: stilus vetus / stilus novus et differentia dierum, mutatio anni 1919 in Regno Vetere, nota de Transsilvania, Banatu et Bucovina, Pascha occidentale et orthodoxum.
- Termini solares Sinici et Novus Annus pro anno electo; atlas kalendariorum ex `data/calendars/*.json` constructus.
- Interfacies octo linguis, themata obscura et clara, per claviaturam accessibilis; sine rete, sine vestigatione.
- Ut applicatio installari potest et post primam visitationem sine nexu praesto est cum per HTTPS praebetur (service worker paginam servat; nihil aliud conditur aut mittitur). Ex fasciculo delato aperta eodem modo operatur, sine installatione.

## Quomodo operetur

- `plugins/<id>.js`: unum modulum ES pro quoque kalendario (`toJD`, `fromJD`, `format`, `fields`); pactum in `CONTRIBUTING.md` describitur.
- `src/engine.mjs` est logica pura (sine DOM); `src/ui.js`, `src/i18n.mjs` et `src/app.css` interfaciem continent.
- `node scripts/build.mjs` omnia in unicum `index.html` componit (et `--check` verificat eum cum `src/` congruere).
- `npm test` probationes exsequitur: conversiones ultro citroque per longa spatia, dies historicos notos et custodias extra fines. Ad evolutionem Node.js 24 vel recentius requiritur; ipsa pagina tantum navigatro cum ES2017 eget.
- `manifest.webmanifest`, `sw.js` et icones per `node scripts/build.mjs` ope instrumenti communis (`pwa` in `src/app.json`) producuntur; `--check` eas quoque verificat, et `npm test` inspicit ut manifestum, versio service worker et CSP cum pagina congruant.

## Limites, aperte dicti

- Kalendarium Hegirae est TABULARE (arithmeticum); kalendarium observatum vel Umm al-Qura uno vel duobus diebus differre potest. Ante annum 1 AH nullum eventum praebet.
- Kalendarium Persicum astronomice computatur (aequinoctium secundum Meeus, meridies Tehrani) pro annis Gregorianis 1001–2999; extra hos fines nullum eventum praebet.
- Kalendarium Sinicum tempore Pekinensi utitur (tempus medium locale ante 1929) et cum 26 datis Novi Anni (1984–2034) et 21 mensibus intercalaribus (1984–2039) comparatum est; ante 1645 est extensio proleptica, non historia officialis; extra annos Gregorianos −1999 ad 3000 nullum eventum praebet.
- Kalendarium Maya correlatione GMT (584283) utitur; aliae correlationes in litteris exstant. Kalendarium Hebraicum est arithmeticum (ab anno 1).
- Data Sol Martis pro hora 00:00 UT datae electae ostenditur; ΔT polynomiis approximatur (error sub una minuta pro annis 1600–2100; extra hos fines incertitudo crescit).
- Dies quibus kalendarium Gregorianum extra Romaniam receptum est non includuntur; qui „non verificati“ notantur in fontibus primariis confirmandi sunt.

## Intra quinque minuta contribue

1. Fac fork huius repositorii.
2. Exemplar `data/calendars/example.json` in `data/calendars/` describe et eum emenda.
3. Exsequere `python scripts/validate.py`.
4. Aperi pull request — contributiones datorum programmationem non requirunt.
5. Ut kalendarium addas, scribe `plugins/<id>.js` et eius probationes, deinde exsequere `npm test` et `node scripts/build.mjs` (vide `CONTRIBUTING.md`).

## Primae quaestiones bonae

Vide `ISSUES_GOOD_FIRST.md` pro muneribus paratis.

## Licentia

Codex: Apache-2.0. Data collata: fontem indica; sub eadem licentia eduntur, nisi fasciculus aliter dicit.

## Subsidium

Si hoc propositum tibi utile est, potes mihi [coffeam emere](https://buymeacoffee.com/echo.of.the.strings).

## Contribuentes

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Te ipsum adde per `@all-contributors please add @you for data` in pull request tuo.
