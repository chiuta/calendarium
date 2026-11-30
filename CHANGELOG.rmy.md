# Lista le paruvimaske

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · **Romani čhib** · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Sastarde
- Month view: pala so pišinas jekh datum, o angluno thabipe ko ‹ › (vaj ko jekh buton «Copy») našadilo, kaj o ikliben katar o ćhet kerdas e pagina palpale maškar o mouse down thaj up; i pagina akana kerel pes palpale samo kana o datum paruvdilo čačes.

### Paruvde
- fff-kit 1.8.1: kana o browser phandel vaj na si les storage (`localStorage`/`sessionStorage` shudel greša vaj nane), i pagina akana startil le temporar storage ando memorija ando than te ačhel; e data na ikerel pes pala so phandel pes i pagina.
- fff-kit 1.8.1: o ghid so baril e cikne kontrolurja dži ko 44 px akana mezurinel vi o laćipe le pagina trupostar thaj le dadeskero, aj jekh rig butonenqi ni kana na nikhlel avri katar o ekrano (e grupa ačhel na pipime kana o baripe šaj te kerel les buti but baro).

## [0.2.0] - 2026-11-17

### Thode
- Jekh konverter so kerel buti maškar dešujekh kalendarurja (Gregorian, Julian, Revised Julian, Hebrew, Hijri tabular, Persian, Coptic, Ethiopian, Chinese lunisolar, Maya, Mars Sol Date), jekh testuime plugin sakones.
- Month view le dujto kalendaroha, rumunikane notiči vaś o phuro/nevo stilo, Westerno thaj Pravoslavno Paško, Chinezikane solar terms thaj Nevo Berš, thaj jekh atlas kerdo katar `data/calendars/`.
- Interface ando oxto čhiba (le sako čhibako datum order), tamni thaj svetle temi, keyboard thaj screen-reader support, mobilo layout.
- Testurja: `node --test` vaś pluginurja, motoro, data thaj prevodurja; browser testurja ando hub (sa e čhiba, accessibility, dušmanikane inputurja, datumura avri katar o raxo).
- `src/`, `plugins/` thaj `scripts/build.mjs`: o jekhutno `index.html` akana kerel pes katar e izvorja, aj `--check` kontrolil les.
- ISSUES_GOOD_FIRST thaj CODE_OF_CONDUCT prevodime ando sa o oxto čhiba.
- README ando anglikano, rumunikano, fransuzikano, italikano, spanjolikano, portugalikano, nemcikano thaj ungrikano: status thaj planned scope kotora (lende katar `ISSUES_GOOD_FIRST.md`).
- Instalibli (PWA): `manifest.webmanifest`, `sw.js` thaj e ikonurja kerde katar o jekhutno kit (`fff-kit/pwa`); i pagina kerel buti offline pala o angluno dikhipe ko HTTPS.

### Paruvde
- `data/calendars/example.json` akana ginavel o Fransuzikano Republikano kalendaro (bi plugin ankhi) sar template vaś e kontribuitorura.
- O workflow kerel buti pe Ubuntu 26.04 le Node.js 26 thaj kerel vi e testurja thaj o build check.

## [0.1.0] - 2026-11-13

### Thode
- Angluno scaffold: struktura, data schema vaj e angluna misalurja, ghide vaś e kontribuitorura ando oxto čhiba.
