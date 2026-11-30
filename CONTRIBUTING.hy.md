# Ներդրում. CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · **Հայերեն** · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Տարբերակ՝ 0.2.1 · Վերջին թարմացում՝ 2026-11-20

1. Fork արեք այս պահոցը։
2. Պատճենեք `data/calendars/example.json`-ը `data/calendars/`-ում և խմբագրեք այն։
3. Գործարկեք `python scripts/validate.py`։
4. Բացեք pull request. տվյալների ներդրումները կոդավորում չեն պահանջում։

## Կանոններ

- Մեկ գրառում = մեկ ֆայլ։
- Միշտ նշեք աղբյուր։
- Ներդրեք միայն այնպիսի նյութ, որը օրինական իրավունք ունեք կիսելու (առանց պատճենված հեղինակային իրավունքով պաշտպանված տեքստի)։
- Եղեք բարի. տես Վարքագծի կանոնագիրքը։

## Օրացույցի plugin-ի ավելացում

1. Ավելացրեք `data/calendars/<id>.json` (սխեման՝ `schema.json`-ում) և գործարկեք `python scripts/validate.py`։
2. Գրեք `plugins/<id>.js`՝ որպես ES մոդուլ (ES2017 շարահյուսություն, առանց import-ների), որը արտահանում է `id`, `fields` և.
   - `toJD(...fields)`. ամսաթվի Julian Day-ը 0h UT-ի դրությամբ, կամ `NaN`, եթե ամսաթիվը գոյություն չունի կամ դուրս է տիրույթից.
   - `fromJD(jd)`. օբյեկտ՝ նույն դաշտերով (թվային դաշտերը `NaN` են աջակցվող տիրույթից դուրս).
   - `format(date, L)`. ցուցադրվող տողը. `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` և `L.list(key)` գալիս են ինտերֆեյսից.
   - ընտրովի՝ `monthList(year, L)` → `[{v, n}]` և `monthTitle(year, month, leap, L)`։
3. Ավելացրեք id-ն `src/engine.mjs`-ի `ORDER`-ում և `GROUPS`-ում, իսկ `cal_<id>`, `reg_<id>` և `rule_<id>` տեքստերը՝ բոլոր ութ լեզուներով `src/i18n.mjs`-ում։
4. Գրեք թեստեր `test/`-ում. round trip-եր երկար տիրույթում և հայտնի ամսաթվեր մեջբերված աղբյուրից. գործարկեք `npm test`։
5. Գործարկեք `node scripts/build.mjs` և commit արեք վերագեներացված `index.html`-ը՝ `src/`-ի հետ միասին։
