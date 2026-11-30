# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verze: 0.2.1 · Naposledy aktualizováno: 22. listopadu 2026

🌐 https://calendarium.chiuta.ro

> Atlas a převodník světových kalendářů, jeden zásuvný modul pro každý kalendář.

Bez obchodování: žádné sledování, žádné reklamy, žádné účty, funguje offline.

## Stav

Alfa, použitelná: převodník, měsíční zobrazení, rumunské poznámky k datům a atlas fungují v jediném souboru `index.html` (otevřete jej offline, bez serveru). Jedenáct kalendářů je implementováno jako zásuvné moduly s testy; omezení jsou uvedena níže.

## Co umí

- Zadejte datum v libovolném kalendáři a uvidíte stejný den ve všech ostatních: gregoriánský, juliánský, revidovaný juliánský (Milanković), hebrejský, hidžra (tabulkový), perský (sluneční hidžra), koptský, etiopský, čínský lunisolární (s přestupnými měsíci), mayský (Long Count, Tzolk’in, Haab’) a Mars Sol Date.
- Juliánské datum, modifikované juliánské datum, den v týdnu, týden ISO, den v roce a počet dní od 1970-01-01.
- Měsíční zobrazení s druhým kalendářem pod každým dnem; kliknutím na den jej převedete.
- Rumunské poznámky: starý styl / nový styl a rozdíl ve dnech, přechod v roce 1919 ve Starém království, poznámka o Sedmihradsku, Banátu a Bukovině, západní a pravoslavné Velikonoce.
- Čínské sluneční termíny a Nový rok pro zvolený rok; atlas kalendářů vytvářený z `data/calendars/*.json`.
- Rozhraní v osmi jazycích, tmavý a světlý motiv, ovládání klávesnicí; žádná síť, žádné sledování.
- Instalovatelné jako aplikace a po první návštěvě dostupné offline, pokud je poskytováno přes HTTPS (service worker uchovává stránku; nic jiného se neukládá ani neodesílá). Při otevření ze staženého souboru funguje stejně, bez instalace.

## Jak to funguje

- `plugins/<id>.js`: jeden modul ES pro každý kalendář (`toJD`, `fromJD`, `format`, `fields`); kontrakt je popsán v `CONTRIBUTING.md`.
- `src/engine.mjs` je čistá logika (bez DOM); `src/ui.js`, `src/i18n.mjs` a `src/app.css` obsahují rozhraní.
- `node scripts/build.mjs` sestaví vše do jediného `index.html` (a `--check` ověří, že odpovídá `src/`).
- `npm test` spouští testy: zpáteční převody v dlouhých rozsazích, známá historická data a ochrany mimo rozsah. Vývoj vyžaduje Node.js 24 nebo novější; samotná stránka potřebuje jen prohlížeč s ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytváří `node scripts/build.mjs` prostřednictvím sdílené sady (`pwa` v `src/app.json`); `--check` je také ověřuje a `npm test` kontroluje, že manifest, verze service workeru a CSP odpovídají stránce.

## Omezení, jasně řečeno

- Kalendář hidžra je TABULKOVÝ (aritmetický); pozorovaný nebo Umm al-Qura se může lišit o 1–2 dny. Před rokem 1 AH nedává žádný výsledek.
- Perský kalendář se počítá astronomicky (rovnodennost podle Meeuse, teheránské poledne) pro gregoriánské roky 1001–2999; mimo tento rozsah nedává žádný výsledek.
- Čínský kalendář používá pekingský čas (místní střední čas před rokem 1929) a je ověřen proti 26 datům Nového roku (1984–2034) a 21 přestupným měsícům (1984–2039); před rokem 1645 jde o proleptické rozšíření, nikoli o oficiální historii; mimo gregoriánské roky −1999 až 3000 nedává žádný výsledek.
- Mayský kalendář používá korelaci GMT (584283); v literatuře existují i jiné korelace. Hebrejský kalendář je aritmetický (od roku 1).
- Mars Sol Date se zobrazuje pro 00:00 UT zvoleného data; ΔT je aproximováno polynomy (chyba pod minutu pro roky 1600–2100; mimo tento rozsah nejistota roste).
- Data přijetí gregoriánského kalendáře mimo Rumunsko nejsou zahrnuta; ta označená „unverified“ je nutné potvrdit v primárních zdrojích.

## Přispějte za 5 minut

1. Vytvořte fork tohoto repozitáře.
2. Zkopírujte `data/calendars/example.json` do `data/calendars/` a upravte jej.
3. Spusťte `python scripts/validate.py`.
4. Otevřete pull request — datové příspěvky nevyžadují programování.
5. Chcete-li přidat kalendář, napište `plugins/<id>.js` a jeho testy, poté spusťte `npm test` a `node scripts/build.mjs` (viz `CONTRIBUTING.md`).

## Dobré první úkoly

Hotové úkoly najdete v `ISSUES_GOOD_FIRST.md`.

## Licence

Kód: MIT. Přispěná data: uveďte jejich zdroj; jsou vydána pod stejnou licencí, pokud soubor neuvádí jinak.

## Podpora

Pokud je tento projekt užitečný, můžete mi [koupit kávu](https://buymeacoffee.com/echo.of.the.strings).

## Přispěvatelé

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Přidejte se pomocí `@all-contributors please add @you for data` ve svém pull requestu.
