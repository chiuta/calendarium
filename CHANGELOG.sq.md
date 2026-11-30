# Regjistri i ndryshimeve

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · **Shqip** · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formati: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Fixed
- Pamja mujore: pas shkrimit të një date, shtypja e parë mbi ‹ › (ose mbi një buton «Copy») humbiste, sepse largimi nga fusha e rivizatonte faqen midis shtypjes dhe lëshimit të miut; faqja tani rivizatohet vetëm kur data ndryshoi vërtet.

### Changed
- fff-kit 1.8.1: kur shfletuesi e bllokon ose i mungon ruajtja (`localStorage`/`sessionStorage` hedhin gabim ose mungojnë), faqja tani niset me ruajtje të përkohshme në memorie në vend që të ndalojë; të dhënat nuk ruhen pas mbylljes së faqes.
- fff-kit 1.8.1: udhëzuesi që zmadhon kontrollet e vogla në 44 px tani mat edhe gjerësinë e trupit të faqes dhe të prindit, kështu që një rresht butonash nuk mund të dalë më jashtë ekranit (grupi lihet i paprekur kur zmadhimi do ta bënte shumë të gjerë).

## [0.2.0] - 2026-11-17

### Added
- Një konvertues funksional mes njëmbëdhjetë kalendarëve (Gregorian, Julian, Julian i rishikuar, Hebraik, Hixhri tabelor, Persian, Kopt, Etiopian, hënor-diellor kinez, Maja, Mars Sol Date), me një shtojcë të testuar për secilin.
- Pamja mujore me kalendar të dytë, shënime për stilin e vjetër/të ri rumun, Pashkët perëndimore dhe ortodokse, termat diellorë dhe Viti i Ri kinez, dhe një atlas i ndërtuar nga `data/calendars/`.
- Ndërfaqe në tetë gjuhë (me radhën e datës së secilës gjuhë), tema e errët dhe e çelët, mbështetje për tastierë dhe lexues ekrani, faqosje për celular.
- Teste: `node --test` për shtojcat, motorin, të dhënat dhe përkthimet; teste shfletuesi në hub (të gjitha gjuhët, aksesueshmëria, hyrje armiqësore, data jashtë diapazonit).
- `src/`, `plugins/` dhe `scripts/build.mjs`: `index.html` i vetëm tani ndërtohet nga burimet, dhe `--check` e verifikon.
- ISSUES_GOOD_FIRST dhe CODE_OF_CONDUCT të përkthyera në të tetë gjuhët.
- README në anglisht, rumanisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht: seksione statusi dhe fushëveprimi të planifikuar (nxjerrë nga `ISSUES_GOOD_FIRST.md`).
- I instalueshëm (PWA): `manifest.webmanifest`, `sw.js` dhe ikonat e gjeneruara nga kit-i i përbashkët (`fff-kit/pwa`); faqja funksionon offline pas vizitës së parë mbi HTTPS.

### Changed
- `data/calendars/example.json` tani përshkruan kalendarin Republikan francez (ende pa shtojcë) si shabllon për kontribuesit.
- Workflow ekzekutohet në Ubuntu 26.04 me Node.js 26 dhe ekzekuton gjithashtu testet dhe kontrollin e ndërtimit.

## [0.1.0] - 2026-11-13

### Added
- Skeleti fillestar: struktura, skema e të dhënave ose shembujt e parë, udhëzues kontributi në tetë gjuhë.
