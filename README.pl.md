# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 22 listopada 2026

🌐 https://calendarium.chiuta.ro

> Atlas i konwerter kalendarzy świata, jedna wtyczka na każdy kalendarz.

Bez handlu: bez śledzenia, bez reklam, bez kont, działa offline.

## Status

Alfa, użyteczna: konwerter, widok miesiąca, rumuńskie uwagi o datach i atlas działają w pojedynczym pliku `index.html` (otwórz go offline, bez serwera). Jedenaście kalendarzy jest zaimplementowanych jako wtyczki z testami; ograniczenia wymieniono poniżej.

## Co potrafi

- Wpisz datę w dowolnym kalendarzu i zobacz ten sam dzień we wszystkich pozostałych: gregoriański, juliański, poprawiony juliański (Milanković), hebrajski, hidżry (tabelaryczny), perski (słoneczny hidżry), koptyjski, etiopski, chiński księżycowo-słoneczny (z miesiącami przestępnymi), Majów (Long Count, Tzolk’in, Haab’) i Mars Sol Date.
- Data juliańska, zmodyfikowana data juliańska, dzień tygodnia, tydzień ISO, dzień roku i liczba dni od 1970-01-01.
- Widok miesiąca z drugim kalendarzem pod każdym dniem; kliknij dzień, aby go przeliczyć.
- Rumuńskie uwagi: stary styl / nowy styl i różnica w dniach, przejście w 1919 roku w Starym Królestwie, uwaga o Transylwanii, Banacie i Bukowinie, Wielkanoc zachodnia i prawosławna.
- Chińskie terminy słoneczne i Nowy Rok dla wybranego roku; atlas kalendarzy budowany z `data/calendars/*.json`.
- Interfejs w ośmiu językach, motyw ciemny i jasny, obsługa z klawiatury; bez sieci, bez śledzenia.
- Można zainstalować jako aplikację i korzystać offline po pierwszej wizycie, gdy jest serwowana przez HTTPS (service worker przechowuje stronę; nic więcej nie jest zapisywane ani wysyłane). Otwarta z pobranego pliku działa tak samo, bez instalacji.

## Jak to działa

- `plugins/<id>.js`: jeden moduł ES na kalendarz (`toJD`, `fromJD`, `format`, `fields`); kontrakt opisano w `CONTRIBUTING.md`.
- `src/engine.mjs` to czysta logika (bez DOM); `src/ui.js`, `src/i18n.mjs` i `src/app.css` zawierają interfejs.
- `node scripts/build.mjs` składa wszystko w pojedynczy `index.html` (a `--check` sprawdza, czy zgadza się z `src/`).
- `npm test` uruchamia testy: konwersje w obie strony na długich zakresach, znane daty historyczne i zabezpieczenia przed wyjściem poza zakres. Rozwój wymaga Node.js 24 lub nowszego; sama strona wymaga tylko przeglądarki z ES2017.
- `manifest.webmanifest`, `sw.js` i ikony są tworzone przez `node scripts/build.mjs` za pomocą wspólnego zestawu (`pwa` w `src/app.json`); `--check` również je weryfikuje, a `npm test` sprawdza, czy manifest, wersja service workera i CSP zgadzają się ze stroną.

## Ograniczenia, powiedziane wprost

- Kalendarz hidżry jest TABELARYCZNY (arytmetyczny); kalendarz obserwacyjny lub Umm al-Qura może się różnić o 1–2 dni. Przed rokiem 1 AH nie daje wyniku.
- Kalendarz perski jest obliczany astronomicznie (równonoc według Meeusa, południe w Teheranie) dla lat gregoriańskich 1001–2999; poza tym zakresem nie daje wyniku.
- Kalendarz chiński używa czasu pekińskiego (lokalny czas średni przed 1929) i jest sprawdzony względem 26 dat Nowego Roku (1984–2034) i 21 miesięcy przestępnych (1984–2039); przed 1645 jest to proleptyczne rozszerzenie, a nie oficjalna historia; poza latami gregoriańskimi od −1999 do 3000 nie daje wyniku.
- Kalendarz Majów używa korelacji GMT (584283); w literaturze istnieją inne korelacje. Kalendarz hebrajski jest arytmetyczny (od roku 1).
- Mars Sol Date jest pokazywany dla 00:00 UT wybranej daty; ΔT jest przybliżane wielomianami (błąd poniżej minuty dla lat 1600–2100; poza tym zakresem niepewność rośnie).
- Daty przyjęcia kalendarza gregoriańskiego poza Rumunią nie są uwzględnione; te oznaczone „unverified” trzeba potwierdzić w źródłach pierwotnych.

## Wesprzyj projekt w 5 minut

1. Zrób fork tego repozytorium.
2. Skopiuj `data/calendars/example.json` do `data/calendars/` i edytuj go.
3. Uruchom `python scripts/validate.py`.
4. Otwórz pull request — wkład w dane nie wymaga programowania.
5. Aby dodać kalendarz, napisz `plugins/<id>.js` i jego testy, a następnie uruchom `npm test` i `node scripts/build.mjs` (zob. `CONTRIBUTING.md`).

## Dobre pierwsze zadania

Gotowe zadania znajdziesz w `ISSUES_GOOD_FIRST.md`.

## Licencja

Kod: MIT. Wnoszone dane: podaj ich źródło; są wydawane na tej samej licencji, chyba że plik stanowi inaczej.

## Wsparcie

Jeśli ten projekt jest przydatny, możesz [postawić mi kawę](https://buymeacoffee.com/echo.of.the.strings).

## Współtwórcy

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dodaj siebie, wpisując `@all-contributors please add @you for data` w swoim pull requeście.
