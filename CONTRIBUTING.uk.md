# Участь у проєкті — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · **Українська** · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версія: 0.2.1 · Останнє оновлення: 2026-11-20

1. Зробіть форк цього репозиторію.
2. Скопіюйте `data/calendars/example.json` до `data/calendars/` і відредагуйте його.
3. Запустіть `python scripts/validate.py`.
4. Відкрийте pull request — внески даних не потребують програмування.

## Правила

- Один запис = один файл.
- Завжди вказуйте джерело.
- Вносьте лише матеріали, якими ви можете законно ділитися (жодного скопійованого тексту, захищеного авторським правом).
- Будьте доброзичливими: див. Кодекс поведінки.

## Додавання плагіна календаря

1. Додайте `data/calendars/<id>.json` (схема в `schema.json`) і запустіть `python scripts/validate.py`.
2. Напишіть `plugins/<id>.js` як модуль ES (синтаксис ES2017, без імпортів), що експортує `id`, `fields` та:
   - `toJD(...fields)`: юліанський день о 0 год UT цієї дати або `NaN`, якщо дати не існує чи вона поза діапазоном;
   - `fromJD(jd)`: об'єкт з тими самими полями (числові поля дорівнюють `NaN` поза підтримуваним діапазоном);
   - `format(date, L)`: рядок для відображення; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` і `L.list(key)` надходять з інтерфейсу;
   - необов'язково `monthList(year, L)` → `[{v, n}]` і `monthTitle(year, month, leap, L)`.
3. Додайте id до `ORDER` і `GROUPS` у `src/engine.mjs`, а тексти `cal_<id>`, `reg_<id>` і `rule_<id>` — всіма вісьмома мовами в `src/i18n.mjs`.
4. Напишіть тести в `test/`: туди-й-назад на довгому діапазоні та відомі дати з цитованого джерела; запустіть `npm test`.
5. Запустіть `node scripts/build.mjs` і закомітьте відновлений `index.html` разом із `src/`.
