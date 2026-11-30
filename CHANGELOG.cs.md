# Seznam změn

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · **Čeština** · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formát: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Fixed
- Měsíční pohled: po zadání data se první stisk ‹ › (nebo tlačítka «Copy») ztratil, protože opuštění pole překreslilo stránku mezi stisknutím a uvolněním myši; stránka se nyní překresluje, jen když se datum skutečně změnilo.

### Changed
- fff-kit 1.8.1: když prohlížeč úložiště blokuje nebo nemá (`localStorage`/`sessionStorage` vyhazují chybu nebo chybí), stránka se nyní spustí s dočasným úložištěm v paměti místo zastavení; data se po zavření stránky neuchovají.
- fff-kit 1.8.1: průvodce, který zvětšuje malé ovládací prvky na 44 px, nyní měří také šířku těla stránky a rodiče, takže řada tlačítek už nemůže přetéct z obrazovky (skupina se nechá beze změny, pokud by zvětšení způsobilo, že bude příliš široká).

## [0.2.0] - 2026-11-17

### Added
- Funkční převodník mezi jedenácti kalendáři (gregoriánský, juliánský, revidovaný juliánský, hebrejský, tabulkový hidžra, perský, koptský, etiopský, čínský lunisolární, mayský, Mars Sol Date), po jednom otestovaném pluginu.
- Měsíční pohled s druhým kalendářem, poznámkami o rumunském starém/novém stylu, západními a pravoslavnými Velikonocemi, čínskými slunečními termíny a Novým rokem a atlasem sestaveným z `data/calendars/`.
- Rozhraní v osmi jazycích (s pořadím data každého jazyka), tmavý a světlý motiv, podpora klávesnice a čtečky obrazovky, rozvržení pro mobily.
- Testy: `node --test` pro pluginy, engine, data a překlady; testy v prohlížeči v hubu (všechny jazyky, přístupnost, nepřátelské vstupy, data mimo rozsah).
- `src/`, `plugins/` a `scripts/build.mjs`: jediný `index.html` se nyní sestavuje ze zdrojů a `--check` jej ověřuje.
- ISSUES_GOOD_FIRST a CODE_OF_CONDUCT přeloženy do všech osmi jazyků.
- README v angličtině, rumunštině, francouzštině, italštině, španělštině, portugalštině, němčině a maďarštině: sekce o stavu a plánovaném rozsahu (odvozené z `ISSUES_GOOD_FIRST.md`).
- Instalovatelné (PWA): `manifest.webmanifest`, `sw.js` a ikony vygenerované sdíleným kitem (`fff-kit/pwa`); stránka po první návštěvě přes HTTPS funguje offline.

### Changed
- `data/calendars/example.json` nyní popisuje francouzský republikánský kalendář (zatím bez pluginu) jako šablonu pro přispěvatele.
- Workflow běží na Ubuntu 26.04 s Node.js 26 a také spouští testy a kontrolu sestavení.

## [0.1.0] - 2026-11-13

### Added
- Úvodní kostra: struktura, datové schéma nebo první příklady, příručky pro přispěvatele v osmi jazycích.
