# Współtworzenie — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · **Polski** · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 2026-11-20

1. Zrób fork tego repozytorium.
2. Skopiuj `data/calendars/example.json` do `data/calendars/` i edytuj go.
3. Uruchom `python scripts/validate.py`.
4. Otwórz pull request — wkład w postaci danych nie wymaga programowania.

## Zasady

- Jeden wpis = jeden plik.
- Zawsze podawaj źródło.
- Wnoś tylko materiał, który możesz legalnie udostępniać (bez kopiowanych tekstów chronionych prawem autorskim).
- Bądź uprzejmy: zob. Kodeks postępowania.

## Dodawanie wtyczki kalendarza

1. Dodaj `data/calendars/<id>.json` (schemat w `schema.json`) i uruchom `python scripts/validate.py`.
2. Napisz `plugins/<id>.js` jako moduł ES (składnia ES2017, bez importów) eksportujący `id`, `fields` oraz:
   - `toJD(...fields)`: dzień juliański o 0h UT dla danej daty lub `NaN`, jeśli data nie istnieje lub jest poza zakresem;
   - `fromJD(jd)`: obiekt z tymi samymi polami (pola liczbowe to `NaN` poza obsługiwanym zakresem);
   - `format(date, L)`: łańcuch do wyświetlenia; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` i `L.list(key)` pochodzą z interfejsu;
   - opcjonalnie `monthList(year, L)` → `[{v, n}]` i `monthTitle(year, month, leap, L)`.
3. Dodaj id do `ORDER` i `GROUPS` w `src/engine.mjs` oraz teksty `cal_<id>`, `reg_<id>` i `rule_<id>` we wszystkich ośmiu językach w `src/i18n.mjs`.
4. Napisz testy w `test/`: przejścia w obie strony na długim zakresie i znane daty z cytowanego źródła; uruchom `npm test`.
5. Uruchom `node scripts/build.mjs` i zatwierdź ponownie wygenerowane `index.html` razem z `src/`.
