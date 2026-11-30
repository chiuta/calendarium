# Участие в разработке — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · **Русский** · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версия: 0.2.1 · Последнее обновление: 2026-11-20

1. Сделайте форк этого репозитория.
2. Скопируйте `data/calendars/example.json` в `data/calendars/` и отредактируйте его.
3. Выполните `python scripts/validate.py`.
4. Откройте pull request — для вклада в данные программирование не требуется.

## Правила

- Одна запись = один файл.
- Всегда указывайте источник.
- Вносите только тот материал, которым вы вправе законно делиться (никакого скопированного текста, защищённого авторским правом).
- Будьте доброжелательны: см. Кодекс поведения.

## Добавление плагина календаря

1. Добавьте `data/calendars/<id>.json` (схема в `schema.json`) и выполните `python scripts/validate.py`.
2. Напишите `plugins/<id>.js` как модуль ES (синтаксис ES2017, без импортов), экспортирующий `id`, `fields` и:
   - `toJD(...fields)`: юлианский день на 0 ч UT этой даты или `NaN`, если даты не существует или она вне диапазона;
   - `fromJD(jd)`: объект с теми же полями (числовые поля равны `NaN` вне поддерживаемого диапазона);
   - `format(date, L)`: строка для отображения; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` и `L.list(key)` предоставляет интерфейс;
   - необязательно `monthList(year, L)` → `[{v, n}]` и `monthTitle(year, month, leap, L)`.
3. Добавьте id в `ORDER` и `GROUPS` в `src/engine.mjs`, а тексты `cal_<id>`, `reg_<id>` и `rule_<id>` — на всех восьми языках в `src/i18n.mjs`.
4. Напишите тесты в `test/`: проверки «туда и обратно» на длинном диапазоне и известные даты из указанного источника; выполните `npm test`.
5. Выполните `node scripts/build.mjs` и закоммитьте заново созданный `index.html` вместе с `src/`.
