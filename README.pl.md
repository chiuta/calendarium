# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlas i konwerter kalendarzy świata, jedna wtyczka na każdy kalendarz.

Trade-free: bez śledzenia, bez reklam, bez kont, działa offline.

## Stan

Alfa, nadająca się do użytku: konwerter, widok miesiąca, notatki o rumuńskich datach i atlas działają w jednym pliku `index.html` (otwórz go offline, bez serwera). Jedenaście kalendarzy zaimplementowano jako wtyczki z testami; ograniczenia wymieniono poniżej.

## Co robi

- Wpisz datę w dowolnym kalendarzu i zobacz ten sam dzień we wszystkich pozostałych: gregoriański, juliański, juliański poprawiony (Milanković), hebrajski, hidżry (tablicowy), perski (słoneczny hidżry), koptyjski, etiopski, chiński księżycowo-słoneczny (z miesiącami przestępnymi), Majów (Długa Rachuba, Tzolk’in, Haab’) oraz marsjańska data słoneczna.
- Dzień juliański, zmodyfikowany dzień juliański, dzień tygodnia, tydzień ISO, dzień roku oraz liczba dni od 1970-01-01.
- Widok miesiąca z drugim kalendarzem pod każdym dniem; kliknij dzień, aby go przeliczyć.
- Notatki rumuńskie: stary styl / nowy styl i różnica w dniach, przejście z 1919 roku w Starym Królestwie, uwaga o Siedmiogrodzie, Banacie i Bukowinie, Wielkanoc zachodnia i prawosławna.
- Chińskie terminy słoneczne i Nowy Rok dla wybranego roku; atlas kalendarzy zbudowany z `data/calendars/*.json`.
- Interfejs w ośmiu językach, ciemny i jasny motyw, dostępny z klawiatury; bez sieci, bez śledzenia.
- Można zainstalować jako aplikację; po pierwszej wizycie jest dostępna offline, gdy jest serwowana przez HTTPS (service worker przechowuje stronę; nic więcej nie jest zapisywane ani wysyłane). Otwarta z pobranego pliku działa tak samo, bez instalacji.

## Jak to działa

- `plugins/<id>.js`: jeden moduł ES na kalendarz (`toJD`, `fromJD`, `format`, `fields`); kontrakt opisano w `CONTRIBUTING.md`.
- `src/engine.mjs` to czysta logika (bez DOM); `src/ui.js`, `src/i18n.mjs` i `src/app.css` zawierają interfejs.
- `node scripts/build.mjs` składa wszystko w jeden `index.html` (a `--check` sprawdza, czy zgadza się z `src/`).
- `npm test` uruchamia testy: konwersje w obie strony na długich zakresach, znane daty historyczne i zabezpieczenia poza zakresem. Do programowania potrzebny jest Node.js 24 lub nowszy; sama strona wymaga tylko przeglądarki z ES2017.
- `manifest.webmanifest`, `sw.js` i ikony powstają w `node scripts/build.mjs` przez wspólny zestaw (`pwa` w `src/app.json`); `--check` sprawdza również je, a `npm test` sprawdza, czy manifest, wersja service workera i CSP zgadzają się ze stroną.

## Ograniczenia, powiedziane wprost

- Kalendarz hidżry jest TABLICOWY (arytmetyczny); kalendarz obserwacyjny lub Umm al-Qura może się różnić o 1–2 dni. Przed rokiem 1 AH nie daje wyniku.
- Kalendarz perski jest liczony astronomicznie (równonoc według Meeusa, południe w Teheranie) dla lat gregoriańskich 1001–2999; poza tym zakresem nie daje wyniku.
- Kalendarz chiński używa czasu pekińskiego (lokalnego czasu średniego przed 1929 rokiem) i jest sprawdzony względem 26 dat Nowego Roku (1984–2034) i 21 miesięcy przestępnych (1984–2039); przed 1645 rokiem jest to rozszerzenie proleptyczne, a nie oficjalna historia; poza latami gregoriańskimi od −1999 do 3000 nie daje wyniku.
- Kalendarz Majów używa korelacji GMT (584283); w literaturze istnieją inne korelacje. Kalendarz hebrajski jest arytmetyczny (od roku 1).
- Marsjańska data słoneczna jest pokazywana dla 00:00 UT wybranej daty; ΔT jest przybliżane wielomianami (błąd poniżej minuty dla lat 1600–2100; poza tym zakresem niepewność rośnie).
- Daty przyjęcia kalendarza gregoriańskiego poza Rumunią nie są uwzględnione; te oznaczone „niezweryfikowane” trzeba potwierdzić w źródłach pierwotnych.

## Dołącz w 5 minut

1. Zrób fork tego repozytorium.
2. Skopiuj `data/calendars/example.json` do `data/calendars/` i edytuj go.
3. Uruchom `python scripts/validate.py`.
4. Otwórz pull request — wkład w postaci danych nie wymaga programowania.
5. Aby dodać kalendarz, napisz `plugins/<id>.js` i jego testy, a potem uruchom `npm test` i `node scripts/build.mjs` (zob. `CONTRIBUTING.md`).

## Dobre pierwsze zadania

Gotowe zadania znajdziesz w `ISSUES_GOOD_FIRST.md`.

## Licencja

Kod: Apache-2.0. Dane wnoszone do projektu: podaj ich źródło; są wydawane na tej samej licencji, chyba że plik mówi inaczej.

## Wsparcie

Jeśli ten projekt jest dla Ciebie przydatny, możesz [postawić mi kawę](https://buymeacoffee.com/echo.of.the.strings).

## Współtwórcy

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dopisz siebie, wpisując w swoim pull requeście `@all-contributors please add @you for data`.
