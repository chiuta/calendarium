# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versija: 0.2.1 · Agorutno nevjaripen: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlaso thaj konvertoro e kalendarengo e lumjako, jekh plugino vaš sako kalendaro.

Trade-free: bi dikhimasko, bi reklamengo, bi kontengo, kerel buti bi internet.

## Statuso

Alfa, šaj labjarel pes: o konvertoro, o dikhipen e masekesko, e ramomata pe rumunikane datumura thaj o atlaso kerel buti ando jekh `index.html` (putar les bi internet, bi serveri). Deš thaj jekh kalendarura si kerde sar pluginura thaj si len testura; e limitura si ramome tele.

## So kerel

- Ramos jekh datum ande sako kalendaro thaj dik o isto djes ande sa le avere: gregorijano, julijano, julijano paruvdo (Milanković), ebrejsko, hidžrako (tabularo), persijsko (e khamesko hidžra), kopto, etiopsko, chinezo lunisolaro (e ekstra masekurenca), maja (Lungo Ginipen, Tzolk’in, Haab’) thaj o Marsosko Sol Datum.
- Julijano Djes, Paruvdo Julijano Djes, djes e kurkesko, ISO kurko, djes e berešesko thaj e djesa katar o 1970-01-01.
- Dikhipen e masekesko, jekh dujto kalendaro tele sako djes; klikin pe jekh djes te paruves les.
- Ramomata pe Rumunija: purano stilo / neve stilo thaj e diferenca ande djesa, o paruvipen katar o 1919 ando Purano Krajlipen, jekh ramomos vaš Transilvanija, Banato thaj Bukovina, Pasxa e Zapadosko thaj e Ortodoksosko.
- E chineze khamesko termina thaj o Nevo Berš vaš o alosardo berš; jekh atlaso e kalendarengo kerdo katar `data/calendars/*.json`.
- Interfejso ande oxto čhiba, kalo thaj parno tema, šaj labjarel pes e tastaturasa; bi rjeta, bi dikhimasko.
- Šaj instalil pes sar aplikacija thaj kerel buti bi internet palal o angluno dikhipen, te si dino prin HTTPS (jekh service worker ikerel i pagina; khanči aver na ikerel pes vaj na bičhalel pes). Putardo katar jekh fajlo ikalo tele, kerel buti sar o isto, bi instalacija.

## Sar kerel buti

- `plugins/<id>.js`: jekh ES modulo vaš sako kalendaro (`toJD`, `fromJD`, `format`, `fields`); o kontrakto si ramome ando `CONTRIBUTING.md`.
- `src/engine.mjs` si čisto logika (bi DOM); `src/ui.js`, `src/i18n.mjs` thaj `src/app.css` ikeren o interfejso.
- `node scripts/build.mjs` khedel sa ande jekh `index.html` (thaj `--check` verifikil kaj si sar `src/`).
- `npm test` startil e testura: konvertipen anglal thaj palpale pe bare intervalura, džanle istorikane datumura thaj kontrole avri katar o intervalo. Vaš o keripen trubul Node.js 24 vaj nevedir; i pagina korrkori trubul numa jekh brauzero e ES2017.
- `manifest.webmanifest`, `sw.js` thaj e ikonura si kerde katar `node scripts/build.mjs` prin o jekhutno kit (`pwa` ande `src/app.json`); `--check` verifikil vi len, thaj `npm test` dikhel kaj o manifesto, e versija e service worker thaj o CSP si sar i pagina.

## Limitura, phende sicile

- O hidžrako kalendaro si o TABULARO (aritmetikano) jekh; o dikhlo vaj Umm al-Qura kalendaro šaj si diferento 1–2 djesenca. Angla o berš 1 AH na del rezultato.
- O persijsko kalendaro keriljol astronomikanes (Meeus ekvinokso, o miezo djes ande Tehran) vaš e gregorijane berša 1001–2999; avri katar kado intervalo na del rezultato.
- O chinezo kalendaro labjarel o Pekingosko vreme (lokalo medio vreme angla o 1929) thaj si verifikime pe 26 datumura e Neve Berešeske (1984–2034) thaj 21 ekstra masekura (1984–2039); angla o 1645 si jekh proleptiko baripen, na i oficijalno istorija; avri katar e gregorijane berša −1999 ke 3000 na del rezultato.
- O maja kalendaro labjarel e GMT korelacija (584283); aver korelacije si ande literatura. O ebrejsko kalendaro si o aritmetikano (katar o berš 1).
- O Marsosko Sol Datum sikavel pes vaš 00:00 UT e alosardo datumeske; o ΔT si kerdo približno e polinomenca (greška tele jekh minuta vaš 1600–2100; e nesigurnost baryol avri katar kado intervalo).
- E datumura kana o Gregorijano kalendaro lelas pes avri katar i Rumunija naj ande; kodola so si markirime “na verifikime” trubun te si konfirmime ande e primarne izvora.

## Ker kontribucija ande 5 minutura

1. Ker jekh fork kale repozitorijumeske.
2. Kopijisar `data/calendars/example.json` ando `data/calendars/` thaj paruv les.
3. Startisar `python scripts/validate.py`.
4. Putar jekh pull request — vaš e podatkura naj trubul programipen.
5. Te ćhuves jekh kalendaro, ramosar `plugins/<id>.js` thaj leskere testura, pala kodo startisar `npm test` thaj `node scripts/build.mjs` (dikh `CONTRIBUTING.md`).

## Lačhe angluni zadaci

Dikh `ISSUES_GOOD_FIRST.md` vaš zadaci so si gataro.

## Licenca

Kodo: Apache-2.0. Podatkura so del pes: phen lengero izvoro; si ikalde tela i ista licenca, te na phenel aver o fajlo.

## Pomoš

Te si kado projekto xasnarno tuke, šaj kines mange [jekh kafa](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuitora

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Ćhuv tut korkoro e `@all-contributors please add @you for data` ande tiro pull request.
