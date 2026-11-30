# Принос — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · **Български** · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версия: 0.2.1 · Последно обновяване: 2026-11-20

1. Направете fork на това хранилище.
2. Копирайте `data/calendars/example.json` в `data/calendars/` и го редактирайте.
3. Изпълнете `python scripts/validate.py`.
4. Отворете pull request — приносите на данни не изискват програмиране.

## Правила

- Един запис = един файл.
- Винаги посочвайте източник.
- Давайте като принос само материал, който законно можете да споделяте (без копиран текст, защитен с авторско право).
- Бъдете любезни: вж. Кодекса за поведение.

## Добавяне на плъгин за календар

1. Добавете `data/calendars/<id>.json` (схемата е в `schema.json`) и изпълнете `python scripts/validate.py`.
2. Напишете `plugins/<id>.js` като ES модул (синтаксис ES2017, без импорти), който експортира `id`, `fields` и:
   - `toJD(...fields)`: юлианският ден в 0 ч UT на датата или `NaN`, ако датата не съществува или е извън обхвата;
   - `fromJD(jd)`: обект със същите полета (числовите полета са `NaN` извън поддържания обхват);
   - `format(date, L)`: низът за показване; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` и `L.list(key)` идват от интерфейса;
   - по избор `monthList(year, L)` → `[{v, n}]` и `monthTitle(year, month, leap, L)`.
3. Добавете id към `ORDER` и `GROUPS` в `src/engine.mjs` и текстовете `cal_<id>`, `reg_<id>` и `rule_<id>` на всичките осем езика в `src/i18n.mjs`.
4. Напишете тестове в `test/`: двупосочни преобразувания върху дълъг обхват и известни дати от цитиран източник; изпълнете `npm test`.
5. Изпълнете `node scripts/build.mjs` и комитнете прегенерирания `index.html` заедно със `src/`.
