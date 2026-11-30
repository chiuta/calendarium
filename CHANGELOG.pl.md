# Dziennik zmian

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · **Polski** · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Fixed
- Widok miesiąca: po wpisaniu daty pierwsze naciśnięcie ‹ › (lub przycisku «Copy») ginęło, ponieważ opuszczenie pola przerysowywało stronę między wciśnięciem a puszczeniem myszy; strona jest teraz przerysowywana tylko wtedy, gdy data naprawdę się zmieniła.

### Changed
- fff-kit 1.8.1: gdy przeglądarka blokuje pamięć trwałą lub jej nie ma (`localStorage`/`sessionStorage` zgłaszają wyjątek lub nie istnieją), strona uruchamia się teraz z tymczasową pamięcią w RAM zamiast się zatrzymać; dane nie są zachowywane po zamknięciu strony.
- fff-kit 1.8.1: przewodnik powiększający małe kontrolki do 44 px mierzy teraz także szerokość treści strony i elementu nadrzędnego, więc rząd przycisków nie może już wyjść poza ekran (grupa pozostaje nietknięta, gdy powiększenie uczyniłoby ją zbyt szeroką).

## [0.2.0] - 2026-11-17

### Added
- Działający konwerter między jedenastoma kalendarzami (gregoriański, juliański, poprawiony juliański, hebrajski, hidżry tabelaryczny, perski, koptyjski, etiopski, chiński księżycowo-słoneczny, Majów, Mars Sol Date), po jednej przetestowanej wtyczce na kalendarz.
- Widok miesiąca z drugim kalendarzem, rumuńskimi notatkami o starym/nowym stylu, Wielkanocą zachodnią i prawosławną, chińskimi terminami słonecznymi i Nowym Rokiem oraz atlasem zbudowanym z `data/calendars/`.
- Interfejs w ośmiu językach (z kolejnością dat właściwą dla każdego języka), motywy ciemny i jasny, obsługa klawiatury i czytników ekranu, układ mobilny.
- Testy: `node --test` dla wtyczek, silnika, danych i tłumaczeń; testy przeglądarkowe w hubie (wszystkie języki, dostępność, wrogie dane wejściowe, daty spoza zakresu).
- `src/`, `plugins/` i `scripts/build.mjs`: pojedynczy `index.html` jest teraz budowany ze źródeł, a `--check` go weryfikuje.
- ISSUES_GOOD_FIRST i CODE_OF_CONDUCT przetłumaczone na wszystkie osiem języków.
- README po angielsku, rumuńsku, francusku, włosku, hiszpańsku, portugalsku, niemiecku i węgiersku: sekcje statusu i planowanego zakresu (wyprowadzone z `ISSUES_GOOD_FIRST.md`).
- Instalowalne (PWA): `manifest.webmanifest`, `sw.js` i ikony generowane przez wspólny zestaw (`fff-kit/pwa`); strona działa offline po pierwszej wizycie przez HTTPS.

### Changed
- `data/calendars/example.json` opisuje teraz francuski kalendarz republikański (jeszcze bez wtyczki) jako szablon dla współtwórców.
- Workflow działa na Ubuntu 26.04 z Node.js 26 i uruchamia także testy oraz kontrolę budowania.

## [0.1.0] - 2026-11-13

### Added
- Szkielet początkowy: struktura, schemat danych lub pierwsze przykłady, przewodniki dla współtwórców w ośmiu językach.
