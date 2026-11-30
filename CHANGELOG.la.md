# Index mutationum

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · **Latina**

Forma: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Correcta
- Species mensis: post diem scriptam, prima pressio in ‹ › (vel in bulla «Copy») amittebatur, quia relinquere campum paginam inter pressionem et dimissionem muris redesignabat; pagina nunc solum redesignatur cum dies vere mutata est.

### Mutata
- fff-kit 1.8.1: cum navigatrum repositorium (`localStorage`/`sessionStorage`) obstruit vel non habet (iactant errorem vel desunt), pagina nunc cum repositorio temporario in memoria incipit potius quam desinit; data post paginam clausam non servantur.
- fff-kit 1.8.1: dux qui regimina parva ad 44 px amplificat nunc etiam latitudinem corporis paginae et parentis metitur, itaque series bullarum e scraeno exire iam non potest (coetus intactus manet si amplificatio eum nimis latum faceret).

## [0.2.0] - 2026-11-17

### Addita
- Convertor operans inter undecim kalendaria (Gregorianum, Iulianum, Iulianum Emendatum, Hebraicum, Hijri tabulare, Persicum, Copticum, Aethiopicum, lunisolare Sinicum, Maya, Mars Sol Date), unum plugin probatum pro quoque.
- Species mensis cum secundo kalendario, notis de stilo veteri/novo Romanico, Pascha Occidentali et Orthodoxo, terminis solaribus et Novo Anno Sinicis, et atlante ex `data/calendars/` aedificato.
- Interfacies in octo linguis (cum ordine dierum cuiusque linguae), themata obscura et clara, auxilium claviaturae et lectoris scraeni, dispositio mobilis.
- Probationes: `node --test` pro pluginis, machina, datis et translationibus; probationes navigatri in centro (omnes linguae, accessibilitas, input hostiles, dies extra ambitum).
- `src/`, `plugins/` et `scripts/build.mjs`: unum `index.html` nunc ex fontibus aedificatur, et `--check` id verificat.
- ISSUES_GOOD_FIRST et CODE_OF_CONDUCT in omnes octo linguas translata.
- README Anglice, Romanice, Gallice, Italice, Hispanice, Lusitanice, Germanice et Hungarice: sectiones de statu et ambitu proposito (ex `ISSUES_GOOD_FIRST.md` derivatae).
- Installabile (PWA): `manifest.webmanifest`, `sw.js` et icones a kit communi (`fff-kit/pwa`) generatae; pagina offline post primam visitationem per HTTPS operatur.

### Mutata
- `data/calendars/example.json` nunc kalendarium Republicanum Gallicum describit (nondum plugin) ut exemplar pro contribuentibus.
- Fluxus operis in Ubuntu 26.04 cum Node.js 26 currit et etiam probationes et verificationem aedificationis currit.

## [0.1.0] - 2026-11-13

### Addita
- Sceleton initiale: structura, schema datorum vel primi exempli, duces contributionis in octo linguis.
