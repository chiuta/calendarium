# בײַטראָגן — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · **ייִדיש** · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

ווערסיע: 0.2.1 · לעצטע אַקטואַליזירונג: 2026-11-20

1. פֿאָרקט דעם רעפּאָזיטאָריע.
2. קאָפּירט `data/calendars/example.json` אין `data/calendars/` און רעדאַגירט עס.
3. לאָזט לויפֿן `python scripts/validate.py`.
4. עפֿנט אַ pull request — דאַטן־בײַטראָגן דאַרפֿן קיין פּראָגראַמירן נישט.

## כּללים

- איין איינטראָג = איין טעקע.
- ציטירט תּמיד אַ קוואַל.
- טראָגט בײַ נאָר מאַטעריאַל וואָס איר מעגט לעגאַל טיילן (קיין קאָפּירטער טעקסט אונטער קאָפּירעכט).
- זײַט גוט: זעט דעם פֿירונג־קאָדעקס.

## צוגעבן אַ קאַלענדאַר־פּלאַגין

1. לייגט צו `data/calendars/<id>.json` (סכעמע אין `schema.json`) און לאָזט לויפֿן `python scripts/validate.py`.
2. שרײַבט `plugins/<id>.js` ווי אַן ES־מאָדול (ES2017־סינטאַקס, קיין imports) וואָס עקספּאָרטירט `id`, `fields` און:
   - `toJD(...fields)`: דער Julian Day אין 0h UT פֿון דעם דאַטום, אָדער `NaN` אויב דער דאַטום עקזיסטירט נישט אָדער איז אַרויס פֿון באַרייך;
   - `fromJD(jd)`: אַן אָביעקט מיט די זעלבע פֿעלדער (נומערישע פֿעלדער זענען `NaN` אַרויס פֿון דעם געשטיצטן באַרייך);
   - `format(date, L)`: דער ווײַזונג־שטריִנג; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` און `L.list(key)` קומען פֿון דעם אינטערפֿייס;
   - אָפּציאָנעל `monthList(year, L)` → `[{v, n}]` און `monthTitle(year, month, leap, L)`.
3. לייגט צו דעם id אין `ORDER` און `GROUPS` אין `src/engine.mjs`, און די טעקסטן `cal_<id>`, `reg_<id>` און `rule_<id>` אין אַלע אַכט שפּראַכן אין `src/i18n.mjs`.
4. שרײַבט טעסטן אין `test/`: round trips איבער אַ לאַנגן באַרייך און באַקאַנטע דאַטומס פֿון אַ ציטירטער קוואַל; לאָזט לויפֿן `npm test`.
5. לאָזט לויפֿן `node scripts/build.mjs` און קאָמיטירט די ווידער־גענערירטע `index.html` צוזאַמען מיט `src/`.
