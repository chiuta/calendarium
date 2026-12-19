# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Verzia: 0.2.1 · Posledná aktualizácia: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlas a prevodník kalendárov sveta, jeden plugin na každý kalendár.

Trade-free: bez sledovania, bez reklám, bez účtov, funguje offline.

## Stav

Alfa, použiteľná: prevodník, zobrazenie mesiaca, poznámky k rumunským dátumom a atlas fungujú v jedinom súbore `index.html` (otvorte ho offline, bez servera). Jedenásť kalendárov je implementovaných ako pluginy s testami; obmedzenia sú uvedené nižšie.

## Čo robí

- Zadajte dátum v ľubovoľnom kalendári a pozrite si ten istý deň vo všetkých ostatných: gregoriánsky, juliánsky, revidovaný juliánsky (Milanković), hebrejský, hidžrský (tabuľkový), perzský (slnečný hidžrský), koptský, etiópsky, čínsky lunisolárny (s priestupnými mesiacmi), mayský (Dlhý počet, Tzolk’in, Haab’) a marsovský slnečný dátum.
- Juliánsky deň, modifikovaný juliánsky deň, deň v týždni, ISO týždeň, deň v roku a počet dní od 1970-01-01.
- Zobrazenie mesiaca s druhým kalendárom pod každým dňom; kliknutím na deň ho prevediete.
- Rumunské poznámky: starý štýl / nový štýl a rozdiel v dňoch, prechod v roku 1919 v Starom kráľovstve, poznámka o Sedmohradsku, Banáte a Bukovine, západná a pravoslávna Veľká noc.
- Čínske slnečné termíny a Nový rok pre zvolený rok; atlas kalendárov zostavený z `data/calendars/*.json`.
- Rozhranie v ôsmich jazykoch, tmavá a svetlá téma, ovládateľné klávesnicou; bez siete, bez sledovania.
- Dá sa nainštalovať ako aplikácia a po prvej návšteve je dostupná offline, ak sa poskytuje cez HTTPS (service worker uchováva stránku; nič iné sa neukladá ani neodosiela). Po otvorení zo stiahnutého súboru funguje rovnako, bez inštalácie.

## Ako to funguje

- `plugins/<id>.js`: jeden modul ES na kalendár (`toJD`, `fromJD`, `format`, `fields`); zmluva je opísaná v `CONTRIBUTING.md`.
- `src/engine.mjs` je čistá logika (bez DOM); `src/ui.js`, `src/i18n.mjs` a `src/app.css` obsahujú rozhranie.
- `node scripts/build.mjs` zloží všetko do jedinej `index.html` (a `--check` overí, že zodpovedá `src/`).
- `npm test` spúšťa testy: spiatočné prevody na dlhých rozsahoch, známe historické dátumy a ochrany mimo rozsahu. Na vývoj je potrebný Node.js 24 alebo novší; samotná stránka potrebuje iba prehliadač s podporou ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytvára `node scripts/build.mjs` cez spoločnú súpravu (`pwa` v `src/app.json`); `--check` ich tiež overuje a `npm test` kontroluje, či manifest, verzia service worker a CSP zodpovedajú stránke.

## Obmedzenia, povedané otvorene

- Kalendár hidžry je TABUĽKOVÝ (aritmetický); pozorovaný alebo Umm al-Qura kalendár sa môže líšiť o 1–2 dni. Pred rokom 1 AH nedáva výsledok.
- Perzský kalendár sa počíta astronomicky (Meeusova rovnodennosť, poludnie v Teheráne) pre gregoriánske roky 1001–2999; mimo tohto rozsahu nedáva výsledok.
- Čínsky kalendár používa pekinský čas (miestny stredný čas pred rokom 1929) a je overený na 26 dátumoch Nového roka (1984–2034) a 21 priestupných mesiacoch (1984–2039); pred rokom 1645 ide o proleptické rozšírenie, nie o oficiálnu históriu; mimo gregoriánskych rokov −1999 až 3000 nedáva výsledok.
- Mayský kalendár používa koreláciu GMT (584283); v literatúre existujú aj iné korelácie. Hebrejský kalendár je aritmetický (od roku 1).
- Marsovský slnečný dátum sa zobrazuje pre 00:00 UT zvoleného dátumu; ΔT je aproximované polynómami (chyba pod minútu pre 1600–2100; mimo tohto rozsahu neistota rastie).
- Dátumy prijatia gregoriánskeho kalendára mimo Rumunska nie sú zahrnuté; tie označené „neoverené“ je treba potvrdiť v primárnych zdrojoch.

## Prispejte za 5 minút

1. Vytvorte fork tohto repozitára.
2. Skopírujte `data/calendars/example.json` do `data/calendars/` a upravte ho.
3. Spustite `python scripts/validate.py`.
4. Otvorte pull request — príspevky s dátami nevyžadujú programovanie.
5. Ak chcete pridať kalendár, napíšte `plugins/<id>.js` a jeho testy, potom spustite `npm test` a `node scripts/build.mjs` (pozri `CONTRIBUTING.md`).

## Dobré prvé úlohy

Hotové úlohy nájdete v `ISSUES_GOOD_FIRST.md`.

## Licencia

Kód: Apache-2.0. Prispievané dáta: uveďte ich zdroj; vydávajú sa pod rovnakou licenciou, pokiaľ súbor nehovorí inak.

## Podpora

Ak je tento projekt užitočný, môžete mi [kúpiť kávu](https://buymeacoffee.com/echo.of.the.strings).

## Prispievatelia

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pridajte sa tak, že vo svojom pull requeste napíšete `@all-contributors please add @you for data`.
