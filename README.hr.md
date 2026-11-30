# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verzija: 0.2.1 · Zadnje ažuriranje: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlas i pretvarač kalendara svijeta, jedan dodatak za svaki kalendar.

Trade-free: bez praćenja, bez oglasa, bez računa, radi izvan mreže.

## Stanje

Alfa, upotrebljiva: pretvarač, prikaz mjeseca, rumunjske bilješke o datumima i atlas rade u jedinstvenom `index.html` (otvorite ga izvan mreže, bez poslužitelja). Jedanaest kalendara implementirano je kao dodaci s testovima; ograničenja su navedena u nastavku.

## Što radi

- Upišite datum u bilo kojem kalendaru i vidite isti dan u svim ostalima: gregorijanski, julijanski, revidirani julijanski (Milanković), hebrejski, hidžretski (tablični), perzijski (Sunčeva hidžra), koptski, etiopski, kineski lunisolarni (s prijestupnim mjesecima), majanski (Dugo brojanje, Tzolk’in, Haab’) i marsovski solarni datum (Mars Sol Date).
- Julijanski dan, modificirani julijanski dan, dan u tjednu, ISO tjedan, dan u godini i broj dana od 1970-01-01.
- Prikaz mjeseca s drugim kalendarom ispod svakog dana; kliknite dan da ga pretvorite.
- Rumunjske bilješke: stari stil / novi stil i razlika u danima, prijelaz 1919. u Staroj Kraljevini, bilješka o Transilvaniji, Banatu i Bukovini, zapadni i pravoslavni Uskrs.
- Kineski solarni termini i Nova godina za odabranu godinu; atlas kalendara izgrađen iz `data/calendars/*.json`.
- Sučelje na osam jezika, tamna i svijetla tema, dostupno tipkovnicom; bez mreže, bez praćenja.
- Može se instalirati kao aplikacija i dostupan je izvan mreže nakon prvog posjeta kad se poslužuje preko HTTPS-a (service worker čuva stranicu; ništa drugo se ne pohranjuje niti šalje). Otvoren iz preuzete datoteke radi jednako, bez instalacije.

## Kako radi

- `plugins/<id>.js`: jedan ES modul po kalendaru (`toJD`, `fromJD`, `format`, `fields`); ugovor je opisan u `CONTRIBUTING.md`.
- `src/engine.mjs` je čista logika (bez DOM-a); `src/ui.js`, `src/i18n.mjs` i `src/app.css` sadrže sučelje.
- `node scripts/build.mjs` sastavlja sve u jedinstveni `index.html` (a `--check` provjerava podudara li se sa `src/`).
- `npm test` pokreće testove: kružne pretvorbe na dugim rasponima, poznate povijesne datume i zaštite izvan raspona. Razvoj zahtijeva Node.js 24 ili noviji; sama stranica treba samo preglednik s ES2017.
- `manifest.webmanifest`, `sw.js` i ikone proizvodi `node scripts/build.mjs` preko zajedničkog kompleta (`pwa` u `src/app.json`); `--check` provjerava i njih, a `npm test` provjerava podudaraju li se manifest, verzija service workera i CSP sa stranicom.

## Ograničenja, rečena otvoreno

- Hidžretski kalendar je TABLIČNI (aritmetički); promatrani ili Umm al-Qura može se razlikovati za 1–2 dana. Prije godine 1 po hidžri ne daje rezultat.
- Perzijski kalendar računa se astronomski (Meeusov ekvinocij, podne u Teheranu) za gregorijanske godine 1001–2999; izvan tog raspona ne daje rezultat.
- Kineski kalendar koristi pekinško vrijeme (lokalno srednje vrijeme prije 1929.) i provjeren je prema 26 datuma Nove godine (1984–2034) i 21 prijestupnom mjesecu (1984–2039); prije 1645. to je proleptičko proširenje, a ne službena povijest; izvan gregorijanskih godina od −1999 do 3000 ne daje rezultat.
- Majanski kalendar koristi GMT korelaciju (584283); u literaturi postoje i druge korelacije. Hebrejski kalendar je aritmetički (od godine 1).
- Marsovski solarni datum prikazuje se za 00:00 UT odabranog datuma; ΔT je aproksimiran polinomima (pogreška manja od minute za 1600–2100; nesigurnost raste izvan tog raspona).
- Datumi usvajanja gregorijanskog kalendara izvan Rumunjske nisu uključeni; oni označeni kao „neprovjereno“ moraju se potvrditi u primarnim izvorima.

## Doprinesite u 5 minuta

1. Napravite fork ovog repozitorija.
2. Kopirajte `data/calendars/example.json` u `data/calendars/` i uredite ga.
3. Pokrenite `python scripts/validate.py`.
4. Otvorite pull request — doprinos podacima ne zahtijeva programiranje.
5. Da biste dodali kalendar, napišite `plugins/<id>.js` i njegove testove, zatim pokrenite `npm test` i `node scripts/build.mjs` (vidi `CONTRIBUTING.md`).

## Dobri prvi zadaci

Gotove zadatke potražite u `ISSUES_GOOD_FIRST.md`.

## Licencija

Kod: MIT. Doprineseni podaci: navedite njihov izvor; objavljuju se pod istom licencijom osim ako datoteka ne kaže drukčije.

## Podrška

Ako vam je ovaj projekt koristan, možete [mi kupiti kavu](https://buymeacoffee.com/echo.of.the.strings).

## Suradnici

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dodajte se tako da u svoj pull request napišete `@all-contributors please add @you for data`.
