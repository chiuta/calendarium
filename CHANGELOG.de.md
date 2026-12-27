# Änderungsprotokoll

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · **Deutsch** · [Magyar](CHANGELOG.hu.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unveröffentlicht]

## [0.3.1] - 2026-12-27

- Month view: after typing a date, the first press on ‹ › (or on a «Copy» button) was lost, because leaving the field redrew the page between mouse down and up; the page is now redrawn only when the date really changed.
- fff-kit 1.8.1: when the browser blocks or lacks storage (`localStorage`/`sessionStorage` throw or are missing), the page now starts with temporary in-memory storage instead of stopping; data is not kept after the page is closed.
- fff-kit 1.8.1: the guide that enlarges small controls to 44 px now also measures the width of the page body and of the parent, so a row of buttons can no longer run off the screen (the group is left untouched when enlarging would make it too wide).
- fff-kit 1.8.5: Die Zoomleiste verdeckt keine Bedienelemente mehr; Importabbruch und Synchronisation verlieren keine Daten mehr.

## [0.2.1] - 2026-11-20

### Behoben
- Monatsansicht: Nach dem Eintippen eines Datums ging der erste Klick auf ‹ › (oder auf eine Schaltfläche „Kopieren“) verloren, weil das Verlassen des Feldes die Seite zwischen Drücken und Loslassen neu zeichnete; die Seite wird jetzt nur neu gezeichnet, wenn sich das Datum wirklich geändert hat.

### Geändert
- fff-kit 1.8.1: Blockiert der Browser den Speicher oder fehlt er (`localStorage`/`sessionStorage` lösen einen Fehler aus oder fehlen), startet die Seite mit einem temporären Arbeitsspeicher, statt anzuhalten; die Daten bleiben nach dem Schließen der Seite nicht erhalten.
- fff-kit 1.8.1: Die Hilfe, die kleine Bedienelemente auf 44 px vergrößert, misst jetzt auch die Breite des Seitenkörpers und des übergeordneten Elements; eine Schaltflächenreihe kann den Bildschirm also nicht mehr verlassen (die Gruppe bleibt unverändert, wenn die Vergrößerung sie zu breit machen würde).

## [0.2.0] - 2026-11-17

### Hinzugefügt
- Ein funktionierender Umrechner zwischen elf Kalendern (gregorianisch, julianisch, revidiert julianisch, hebräisch, Hidschri tabellarisch, persisch, koptisch, äthiopisch, chinesisch lunisolar, Maya, Marssol-Datum), je ein getestetes Plugin.
- Monatsansicht mit zweitem Kalender, Hinweise zu altem/neuem Stil in Rumänien, westliches und orthodoxes Ostern, chinesische Sonnenjahrpunkte und Neujahr sowie ein Atlas aus `data/calendars/`.
- Oberfläche in acht Sprachen (mit der Datumsreihenfolge jeder Sprache), dunkles und helles Design, Tastatur- und Screenreader-Unterstützung, mobiles Layout.
- Tests: `node --test` für Plugins, Engine, Daten und Übersetzungen; Browsertests im Hub (alle Sprachen, Barrierefreiheit, feindliche Eingaben, Daten außerhalb des Bereichs).
- `src/`, `plugins/` und `scripts/build.mjs`: Die eine `index.html` wird jetzt aus Quellen gebaut, `--check` prüft sie.
- ISSUES_GOOD_FIRST und CODE_OF_CONDUCT in alle acht Sprachen übersetzt.
- README auf Englisch, Rumänisch, Französisch, Italienisch, Spanisch, Portugiesisch, Deutsch und Ungarisch: Abschnitte zu Status und geplantem Umfang (abgeleitet aus `ISSUES_GOOD_FIRST.md`).
- Installierbar (PWA): `manifest.webmanifest`, `sw.js` und die Symbole werden vom gemeinsamen Kit (`fff-kit/pwa`) erzeugt; die Seite funktioniert nach dem ersten Besuch über HTTPS offline.

### Geändert
- `data/calendars/example.json` beschreibt jetzt den französischen Revolutionskalender (noch ohne Plugin) als Vorlage für Beitragende.
- Der Workflow läuft auf Ubuntu 26.04 mit Node.js 26 und führt auch die Tests und die Build-Prüfung aus.

## [0.1.0] - 2026-11-13

### Hinzugefügt
- Erstes Gerüst: Struktur, Datenschema oder erste Beispiele, Beitragsanleitungen in acht Sprachen.
