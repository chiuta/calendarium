# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Verze: 0.2.1 · Poslední aktualizace: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlas a převodník kalendářů světa, jeden plugin na každý kalendář.

Trade-free: bez sledování, bez reklam, bez účtů, funguje offline.

## Stav

Alfa, použitelná: převodník, zobrazení měsíce, poznámky k rumunským datům a atlas fungují v jediném souboru `index.html` (otevřete jej offline, bez serveru). Jedenáct kalendářů je implementováno jako pluginy s testy; omezení jsou uvedena níže.

## Co umí

- Zadejte datum v libovolném kalendáři a podívejte se na stejný den ve všech ostatních: gregoriánský, juliánský, revidovaný juliánský (Milanković), hebrejský, hidžrský (tabulkový), perský (sluneční hidžrský), koptský, etiopský, čínský lunisolární (s přestupnými měsíci), mayský (Dlouhý počet, Tzolk’in, Haab’) a marsovské sluneční datum.
- Juliánský den, modifikovaný juliánský den, den v týdnu, ISO týden, den v roce a počet dnů od 1970-01-01.
- Zobrazení měsíce s druhým kalendářem pod každým dnem; kliknutím na den jej převedete.
- Rumunské poznámky: starý styl / nový styl a rozdíl ve dnech, přechod v roce 1919 ve Starém království, poznámka o Sedmihradsku, Banátu a Bukovině, západní a pravoslavné Velikonoce.
- Čínské sluneční termíny a Nový rok pro zvolený rok; atlas kalendářů sestavený z `data/calendars/*.json`.
- Rozhraní v osmi jazycích, tmavý a světlý motiv, ovladatelné klávesnicí; bez sítě, bez sledování.
- Lze nainstalovat jako aplikaci a po první návštěvě je dostupná offline, pokud je poskytována přes HTTPS (service worker uchovává stránku; nic jiného se neukládá ani neodesílá). Po otevření ze staženého souboru funguje stejně, bez instalace.

## Jak to funguje

- `plugins/<id>.js`: jeden modul ES na kalendář (`toJD`, `fromJD`, `format`, `fields`); kontrakt je popsán v `CONTRIBUTING.md`.
- `src/engine.mjs` je čistá logika (bez DOM); `src/ui.js`, `src/i18n.mjs` a `src/app.css` obsahují rozhraní.
- `node scripts/build.mjs` složí vše do jediného `index.html` (a `--check` ověří, že odpovídá `src/`).
- `npm test` spouští testy: zpětné převody na dlouhých rozsazích, známá historická data a ochrany mimo rozsah. Pro vývoj je potřeba Node.js 24 nebo novější; samotná stránka potřebuje jen prohlížeč s podporou ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytváří `node scripts/build.mjs` prostřednictvím sdílené sady (`pwa` v `src/app.json`); `--check` je také ověřuje a `npm test` kontroluje, zda manifest, verze service workeru a CSP odpovídají stránce.

## Omezení, řečená otevřeně

- Kalendář hidžra je TABULKOVÝ (aritmetický); pozorovaný nebo Umm al-Qura kalendář se může lišit o 1–2 dny. Před rokem 1 AH nedává výsledek.
- Perský kalendář se počítá astronomicky (Meeusova rovnodennost, poledne v Teheránu) pro gregoriánské roky 1001–2999; mimo tento rozsah nedává výsledek.
- Čínský kalendář používá pekingský čas (místní střední čas před rokem 1929) a je ověřen na 26 datech Nového roku (1984–2034) a 21 přestupných měsících (1984–2039); před rokem 1645 jde o proleptické rozšíření, nikoli o oficiální historii; mimo gregoriánské roky −1999 až 3000 nedává výsledek.
- Mayský kalendář používá korelaci GMT (584283); v literatuře existují i jiné korelace. Hebrejský kalendář je aritmetický (od roku 1).
- Marsovské sluneční datum se zobrazuje pro 00:00 UT zvoleného data; ΔT je aproximováno polynomy (chyba pod minutu pro 1600–2100; mimo tento rozsah nejistota roste).
- Data přijetí gregoriánského kalendáře mimo Rumunsko nejsou zahrnuta; ta označená „neověřeno“ je třeba potvrdit v primárních zdrojích.

## Přispějte za 5 minut

1. Vytvořte fork tohoto repozitáře.
2. Zkopírujte `data/calendars/example.json` do `data/calendars/` a upravte jej.
3. Spusťte `python scripts/validate.py`.
4. Otevřete pull request — příspěvky s daty nevyžadují programování.
5. Chcete-li přidat kalendář, napište `plugins/<id>.js` a jeho testy, poté spusťte `npm test` a `node scripts/build.mjs` (viz `CONTRIBUTING.md`).

## Dobré první úkoly

Hotové úkoly najdete v `ISSUES_GOOD_FIRST.md`.

## Licence

Kód: Apache-2.0. Přispívaná data: uveďte jejich zdroj; vydávají se pod stejnou licencí, pokud soubor neříká jinak.

## Podpora

Pokud je tento projekt užitečný, můžete mi [koupit kávu](https://buymeacoffee.com/echo.of.the.strings).

## Přispěvatelé

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Přidejte se tak, že ve svém pull requestu napíšete `@all-contributors please add @you for data`.
