# Ŝanĝoprotokolo

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · **Esperanto** · [Latina](CHANGELOG.la.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Fixed
- Monata vido: post tajpo de dato, la unua premo sur ‹ › (aŭ sur butono «Copy») perdiĝis, ĉar forlaso de la kampo redesegnis la paĝon inter musa premo kaj liberigo; la paĝo nun estas redesegnata nur kiam la dato vere ŝanĝiĝis.

### Changed
- fff-kit 1.8.1: kiam la retumilo blokas aŭ mankas stokado (`localStorage`/`sessionStorage` ĵetas eraron aŭ mankas), la paĝo nun komencas kun portempa stokado en memoro anstataŭ halti; datumoj ne estas konservataj post la fermo de la paĝo.
- fff-kit 1.8.1: la gvidilo, kiu pligrandigas malgrandajn regilojn ĝis 44 px, nun mezuras ankaŭ la larĝon de la paĝa korpo kaj de la gepatro, por ke vico da butonoj ne plu elŝoviĝu el la ekrano (la grupo restas netuŝita, kiam pligrandigo igus ĝin tro larĝa).

## [0.2.0] - 2026-11-17

### Added
- Funkcianta konvertilo inter dek unu kalendaroj (gregoria, julia, reviziita julia, hebrea, hijra tabela, persa, kopta, etiopa, ĉina lunsuna, maya, Mars Sol Date), unu testita kromprogramo ĉiu.
- Monata vido kun dua kalendaro, notoj pri malnova/nova stilo en la rumana, okcidenta kaj ortodoksa Pasko, ĉinaj sunaj terminoj kaj Nova Jaro, kaj atlaso konstruita el `data/calendars/`.
- Interfaco en ok lingvoj (kun la dato-ordo de ĉiu lingvo), malhela kaj hela etosoj, subteno de klavaro kaj ekranlegilo, poŝtelefona aranĝo.
- Testoj: `node --test` por kromprogramoj, motoro, datumoj kaj tradukoj; retumilaj testoj en la nabo (ĉiuj lingvoj, alirebleco, malamikaj enigoj, datoj ekster amplekso).
- `src/`, `plugins/` kaj `scripts/build.mjs`: la unusola `index.html` nun estas konstruata el fontoj, kaj `--check` kontrolas ĝin.
- ISSUES_GOOD_FIRST kaj CODE_OF_CONDUCT tradukitaj en ĉiujn ok lingvojn.
- README en la angla, rumana, franca, itala, hispana, portugala, germana kaj hungara: sekcioj pri stato kaj planita amplekso (derivitaj el `ISSUES_GOOD_FIRST.md`).
- Instalebla (PWA): `manifest.webmanifest`, `sw.js` kaj piktogramoj generitaj de la komuna ilaro (`fff-kit/pwa`); la paĝo funkcias senrete post la unua vizito per HTTPS.

### Changed
- `data/calendars/example.json` nun priskribas la francan respublikan kalendaron (ankoraŭ sen kromprogramo) kiel ŝablonon por kontribuantoj.
- La laborfluo rulas sur Ubuntu 26.04 kun Node.js 26 kaj rulas ankaŭ la testojn kaj la konstrukontrolon.

## [0.1.0] - 2026-11-13

### Added
- Komenca skeleto: strukturo, datuma skemo aŭ unuaj ekzemploj, kontribuaj gvidiloj en ok lingvoj.
