# Dnevnik promjena

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · **Hrvatski** · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Fixed
- Mjesečni prikaz: nakon upisa datuma prvi pritisak na ‹ › (ili na tipku «Copy») bio je izgubljen jer je napuštanje polja ponovno iscrtalo stranicu između pritiska i otpuštanja miša; stranica se sada ponovno iscrtava samo kad se datum doista promijenio.

### Changed
- fff-kit 1.8.1: kad preglednik blokira pohranu ili je nema (`localStorage`/`sessionStorage` bacaju iznimku ili nedostaju), stranica se sada pokreće s privremenom pohranom u memoriji umjesto da stane; podaci se ne zadržavaju nakon zatvaranja stranice.
- fff-kit 1.8.1: vodič koji povećava male kontrole na 44 px sada mjeri i širinu tijela stranice i roditelja, pa red tipki više ne može izaći izvan zaslona (skupina se ne dira kad bi povećanje bilo preširoko).

## [0.2.0] - 2026-11-17

### Added
- Radni pretvarač između jedanaest kalendara (gregorijanski, julijanski, revidirani julijanski, hebrejski, tablični hidžretski, perzijski, koptski, etiopski, kineski lunisolarni, majanski, Mars Sol Date), po jedan testirani dodatak za svaki.
- Mjesečni prikaz s drugim kalendarom, napomenama o starom/novom stilu u Rumunjskoj, zapadnim i pravoslavnim Uskrsom, kineskim solarnim razdobljima i Novom godinom te atlasom izgrađenim iz `data/calendars/`.
- Sučelje na osam jezika (s redoslijedom datuma svakog jezika), tamna i svijetla tema, podrška za tipkovnicu i čitače zaslona, mobilni raspored.
- Testovi: `node --test` za dodatke, pogon, podatke i prijevode; testovi preglednika u hubu (svi jezici, pristupačnost, neprijateljski ulazi, datumi izvan raspona).
- `src/`, `plugins/` i `scripts/build.mjs`: jedinstveni `index.html` sada se gradi iz izvora, a `--check` ga provjerava.
- ISSUES_GOOD_FIRST i CODE_OF_CONDUCT prevedeni na svih osam jezika.
- README na engleskom, rumunjskom, francuskom, talijanskom, španjolskom, portugalskom, njemačkom i mađarskom: odjeljci o statusu i planiranom opsegu (izvedeni iz `ISSUES_GOOD_FIRST.md`).
- Instalabilno (PWA): `manifest.webmanifest`, `sw.js` i ikone generirane zajedničkim kitom (`fff-kit/pwa`); stranica radi izvanmrežno nakon prvog posjeta preko HTTPS‑a.

### Changed
- `data/calendars/example.json` sada opisuje francuski revolucionarni kalendar (još bez dodatka) kao predložak za suradnike.
- Tijek rada izvodi se na Ubuntu 26.04 s Node.js 26 te također izvodi testove i provjeru izgradnje.

## [0.1.0] - 2026-11-13

### Added
- Početni kostur: struktura, shema podataka ili prvi primjeri, vodiči za doprinos na osam jezika.
