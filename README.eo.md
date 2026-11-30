# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

Versio: 0.2.1 · Laste ĝisdatigita: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlaso kaj konvertilo de la kalendaroj de la mondo, unu kromprogramo por ĉiu kalendaro.

Sen komerco (trade-free): sen spurado, sen reklamoj, sen kontoj, funkcias senrete.

## Stato

Alfa, uzebla: la konvertilo, la monata vido, la rumanaj datnotoj kaj la atlaso funkcias en la unusola `index.html` (malfermu ĝin senrete, sen servilo). Dek unu kalendaroj estas realigitaj kiel kromprogramoj kun testoj; la limoj estas listigitaj sube.

## Kion ĝi faras

- Tajpu daton en iu ajn kalendaro kaj vidu la saman tagon en ĉiuj aliaj: gregoria, julia, reviziita julia (Milanković), hebrea, hĝria (tabela), persa (suna hĝria), kopta, etiopa, ĉina lunsuna (kun superaj monatoj), maya (Long Count, Tzolk’in, Haab’) kaj la Marsa Sol Date.
- Julia tago, modifita julia tago, semajntago, ISO-semajno, tago de la jaro kaj tagoj ekde 1970-01-01.
- Monata vido kun dua kalendaro sub ĉiu tago; alklaku tagon por konverti ĝin.
- Rumanaj notoj: malnova stilo / nova stilo kaj la diferenco en tagoj, la ŝanĝo de 1919 en la Malnova Regno, noto pri Transilvanio, Banato kaj Bukovino, okcidenta kaj ortodoksa Pasko.
- Ĉinaj sunaj terminoj kaj Novjaro por la elektita jaro; atlaso de la kalendaroj konstruita el `data/calendars/*.json`.
- Interfaco en ok lingvoj, malhela kaj hela temoj, atingebla per klavaro; sen reto, sen spurado.
- Instalebla kiel aplikaĵo kaj disponebla senrete post la unua vizito kiam servata per HTTPS (service worker konservas la paĝon; nenio alia estas konservata aŭ sendata). Malfermita el elŝutita dosiero, ĝi funkcias same, sen instalo.

## Kiel ĝi funkcias

- `plugins/<id>.js`: unu ES-modulo por ĉiu kalendaro (`toJD`, `fromJD`, `format`, `fields`); la kontrakto estas priskribita en `CONTRIBUTING.md`.
- `src/engine.mjs` estas pura logiko (sen DOM); `src/ui.js`, `src/i18n.mjs` kaj `src/app.css` entenas la interfacon.
- `node scripts/build.mjs` kunmetas ĉion en la unusolan `index.html` (kaj `--check` kontrolas ke ĝi kongruas kun `src/`).
- `npm test` rulas la testojn: duflankaj konvertoj tra longaj intervaloj, konataj historiaj datoj kaj gardoj ekster-intervalaj. Disvolvado postulas Node.js 24 aŭ pli novan; la paĝo mem postulas nur retumilon kun ES2017.
- `manifest.webmanifest`, `sw.js` kaj la piktogramoj estas produktataj de `node scripts/build.mjs` per la komuna ilaro (`pwa` en `src/app.json`); `--check` ankaŭ kontrolas ilin, kaj `npm test` kontrolas ke la manifesto, la versio de la service worker kaj la CSP kongruas kun la paĝo.

## Limoj, klare dirite

- La hĝria kalendaro estas la TABELA (aritmetika); la observata aŭ Umm al-Qura povas diferenci je 1–2 tagoj. Antaŭ la jaro 1 AH ĝi donas neniun rezulton.
- La persa kalendaro estas kalkulata astronomie (ekvinokso laŭ Meeus, tagmezo de Teherano) por gregoriaj jaroj 1001–2999; ekster tiu intervalo ĝi donas neniun rezulton.
- La ĉina kalendaro uzas Pekinan tempon (loka meza tempo antaŭ 1929) kaj estas kontrolita kontraŭ 26 Novjaraj datoj (1984–2034) kaj 21 superaj monatoj (1984–2039); antaŭ 1645 ĝi estas prolepsa etendo, ne la oficiala historio; ekster gregoriaj jaroj −1999 ĝis 3000 ĝi donas neniun rezulton.
- La maya kalendaro uzas la GMT-korelacion (584283); aliaj korelacioj ekzistas en la literaturo. La hebrea kalendaro estas la aritmetika (ekde jaro 1).
- La Marsa Sol Date estas montrata por 00:00 UT de la elektita dato; ΔT estas proksimumata per polinomoj (eraro sub unu minuto por 1600–2100; necerteco kreskas ekster tiu intervalo).
- Datoj de akcepto de la gregoria kalendaro ekster Rumanio ne estas inkluzivitaj; tiuj markitaj “unverified” devas esti konfirmitaj en primaraj fontoj.

## Kontribuu en 5 minutoj

1. Forku ĉi tiun deponejon.
2. Kopiu `data/calendars/example.json` en `data/calendars/` kaj redaktu ĝin.
3. Rulu `python scripts/validate.py`.
4. Malfermu pull request — datumaj kontribuoj ne postulas programadon.
5. Por aldoni kalendaron, skribu `plugins/<id>.js` kaj ĝiajn testojn, poste rulu `npm test` kaj `node scripts/build.mjs` (vidu `CONTRIBUTING.md`).

## Bonaj unuaj taskoj

Vidu `ISSUES_GOOD_FIRST.md` por pretaj taskoj.

## Licenco

Kodo: MIT. Kontribuitaj datumoj: indiku ilian fonton; ili estas eldonitaj sub la sama licenco, krom se la dosiero diras alie.

## Subteno

Se ĉi tiu projekto estas utila, vi povas [aĉeti al mi kafon](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuantoj

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Aldonu vin mem per `@all-contributors please add @you for data` en via pull request.
