# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versioni: 0.2.1 · Përditësuar së fundi: 22 nëntor 2026

🌐 https://calendarium.chiuta.ro

> Një atlas dhe konvertues i kalendarëve të botës, një shtojcë për çdo kalendar.

Pa tregti (trade-free): pa gjurmim, pa reklama, pa llogari, punon pa internet.

## Statusi

Alfa, e përdorshme: konvertuesi, pamja e muajit, shënimet rumune për datat dhe atlasi punojnë në skedarin e vetëm `index.html` (hapeni pa internet, pa server). Njëmbëdhjetë kalendarë janë zbatuar si shtojca me teste; kufizimet renditen më poshtë.

## Çfarë bën

- Shkruani një datë në çfarëdo kalendari dhe shihni të njëjtën ditë në të gjithë të tjerët: gregorian, julian, julian i rishikuar (Milanković), hebraik, hixhri (tabelor), persian (hixhri diellor), kopt, etiopian, kinez henor-diellor (me muaj të brishtë), maja (Long Count, Tzolk’in, Haab’) dhe Mars Sol Date.
- Dita Juliane, Dita Juliane e Modifikuar, dita e javës, java ISO, dita e vitit dhe ditët që nga 1970-01-01.
- Pamja e muajit me një kalendar të dytë nën çdo ditë; klikoni një ditë për ta konvertuar.
- Shënime rumune: stili i vjetër / stili i ri dhe diferenca në ditë, kalimi i vitit 1919 në Mbretërinë e Vjetër, një shënim për Transilvaninë, Banatin dhe Bukovinën, Pashkët perëndimore dhe ortodokse.
- Termat diellorë kinezë dhe Viti i Ri për vitin e zgjedhur; një atlas i kalendarëve i ndërtuar nga `data/calendars/*.json`.
- Ndërfaqe në tetë gjuhë, tema e errët dhe e çelët, e arritshme me tastierë; pa rrjet, pa gjurmim.
- Instalohet si aplikacion dhe është i disponueshëm pa internet pas vizitës së parë kur shërbehet përmes HTTPS (një service worker e ruan faqen; asgjë tjetër nuk ruhet apo dërgohet). Kur hapet nga një skedar i shkarkuar, punon njëlloj, pa instalim.

## Si punon

- `plugins/<id>.js`: një modul ES për çdo kalendar (`toJD`, `fromJD`, `format`, `fields`); kontrata përshkruhet në `CONTRIBUTING.md`.
- `src/engine.mjs` është logjikë e pastër (pa DOM); `src/ui.js`, `src/i18n.mjs` dhe `src/app.css` përmbajnë ndërfaqen.
- `node scripts/build.mjs` monton të gjitha në `index.html` të vetëm (dhe `--check` verifikon që përputhet me `src/`).
- `npm test` ekzekuton testet: konvertime vajtje-ardhje mbi intervale të gjata, data historike të njohura dhe mbrojtje jashtë intervalit. Zhvillimi kërkon Node.js 24 ose më të ri; vetë faqja kërkon vetëm një shfletues me ES2017.
- `manifest.webmanifest`, `sw.js` dhe ikonat prodhohen nga `node scripts/build.mjs` përmes kompletit të përbashkët (`pwa` te `src/app.json`); `--check` i verifikon edhe ato, dhe `npm test` kontrollon që manifesti, versioni i service worker dhe CSP të përputhen me faqen.

## Kufizimet, të thëna qartë

- Kalendari hixhri është ai TABELOR (aritmetik); ai i vëzhguar ose Umm al-Qura mund të ndryshojë me 1–2 ditë. Para vitit 1 AH nuk jep rezultat.
- Kalendari persian llogaritet astronomikisht (ekuinoksi sipas Meeus, mesdita e Teheranit) për vitet gregoriane 1001–2999; jashtë këtij intervali nuk jep rezultat.
- Kalendari kinez përdor kohën e Pekinit (koha mesatare vendore para 1929) dhe është kontrolluar me 26 data të Vitit të Ri (1984–2034) dhe 21 muaj të brishtë (1984–2039); para 1645 është zgjerim proleptik, jo historia zyrtare; jashtë viteve gregoriane −1999 deri 3000 nuk jep rezultat.
- Kalendari maja përdor korrelacionin GMT (584283); në literaturë ekzistojnë korrelacione të tjera. Kalendari hebraik është ai aritmetik (nga viti 1).
- Mars Sol Date shfaqet për 00:00 UT të datës së zgjedhur; ΔT përafrohet me polinome (gabim nën një minutë për 1600–2100; pasiguria rritet jashtë këtij intervali).
- Datat e miratimit të kalendarit gregorian jashtë Rumanisë nuk përfshihen; ato të shënuara “unverified” duhet të konfirmohen në burime parësore.

## Kontribuoni në 5 minuta

1. Bëni fork këtë depo.
2. Kopjoni `data/calendars/example.json` te `data/calendars/` dhe redaktojeni.
3. Ekzekutoni `python scripts/validate.py`.
4. Hapni një pull request — kontributet e të dhënave nuk kërkojnë programim.
5. Për të shtuar një kalendar, shkruani `plugins/<id>.js` dhe testet e tij, pastaj ekzekutoni `npm test` dhe `node scripts/build.mjs` (shihni `CONTRIBUTING.md`).

## Detyra të mira për fillim

Shihni `ISSUES_GOOD_FIRST.md` për detyra të gatshme.

## Licenca

Kodi: MIT. Të dhënat e kontribuara: tregoni burimin; ato publikohen nën të njëjtën licencë, përveç nëse skedari thotë ndryshe.

## Mbështetje

Nëse ky projekt ju hyn në punë, mund të [më blini një kafe](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuuesit

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Shtoni veten me `@all-contributors please add @you for data` në pull request-in tuaj.
