# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versia: 0.2.1 · Ultimo nevipe: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Atlas thaj konvertor le kalendarenqo e lumiake, jekh plugin vaś sar kalendar.

Trade-free: bi pakhipaske, bi reklamenqe, bi konturenqe, kerel buti bi internetoski.

## Sar si

Alfa, ka šaj xasnaris: o konvertor, o dikhipe le chonesqo, e rumunikane notițe vaś e data thaj o atlas keren buti ando jekh `index.html` (putrav les bi internetoski, bi servereski). Deșujekh kalendarya si kerde sar plugin-urya le testença; e limite si pisinde tele.

## So kerel

- Tipisar jekh data ano sar kalendar thaj dikh o mismo djes ande sa e avere: gregorian, julian, julian ćerdo neve (Milanković), evreiko, hijri (tabelaro), persiko (Solar Hijri), koptiko, etiopiko, chinezo chonesqo-kamesqo (le barvale chonença), maya (Long Count, Tzolk’in, Haab’) thaj o Mars Sol Date.
- Julian Day, Modified Julian Day, o djes la kurkeqo, e kurke ISO, o djes le berșesqo thaj e dyesa katar 1970-01-01.
- Dikhipe le chonesqo e dujto kalendareça tel sa o djes; kliknisar pe jekh djes te konvertines les.
- Rumunikane notițe: purano stil / neve stil thaj e diferența ande dyesa, e ćirdini 1919 ando Purano Kraļipe, jekh notița vaś e Transilvania, o Banat thaj e Bucovina, e Patrada e Vestesqi thaj e Ortodoxo.
- Chinezo kham-terminurya thaj o Neve Bers vaś o bers so alosardan; jekh atlas le kalendarenqo kerdo katar `data/calendars/*.json`.
- Interfața ando oxto čhiba, tunyarime thaj ujalo temi, šaj te xasnarel e klaviaturaça; bi rețeaqi, bi pakhipaske.
- Šaj te instalines sar aplikația thaj si ando-offline pale o ǰango dikhipe kana si dino pe HTTPS (jekh service worker rakhel e rigi; ništo aver na rakhel pes vaj na bićhavel pes). Putrado katar jekh fișier tidino kerel buti sar kodoleske, bi instalaciaqi.

## Sar kerel buti

- `plugins/<id>.js`: jekh ES modulo vaś sar kalendar (`toJD`, `fromJD`, `format`, `fields`); o kontrakto si describime ando `CONTRIBUTING.md`.
- `src/engine.mjs` si čačipaski logika (bi DOM); `src/ui.js`, `src/i18n.mjs` thaj `src/app.css` si e interfața.
- `node scripts/build.mjs` ćidel sa ando jekh `index.html` (thaj `--check` dikhel te si jekh le `src/`-eça).
- `npm test` kerel e testurya: ciklo pe baro sikavipe, pindźarde istorikane data thaj o garzipe avrijal e limite. Vaś e dezvoltare trubul Node.js 24 vaj maj neve; e rig korkori trubul sama brauzer le ES2017-eça.
- `manifest.webmanifest`, `sw.js` thaj e ikonurya si kerde katar `node scripts/build.mjs` prekal o khetano kit (`pwa` ando `src/app.json`); `--check` dikhel the len, thaj `npm test` dikhel te si jekh o manifest, e versia le service worker thaj o CSP e rigaça.

## E limite, phenime putardes

- O Hijri kalendar si o TABELARO (aritmetiko); o dikhlo vaj Umm al-Qura šaj te avel diferit 1–2 dyesa. Angla o bers 1 AH na del rezultato.
- O persiko kalendar si kalkulime astronomikanes (Meeus equinox, Tehran noon) vaś e gregorian bershen 1001–2999; avrijal kadava limit na del rezultato.
- O chinezo kalendar xasnarel o Beijing vaxt (e thanesqo mesaqo vaxt angla 1929) thaj si dikhlo pe 26 datenqe le Neve Bershesqe (1984–2034) thaj 21 barvale chonenqe (1984–2039); angla 1645 si jekh proleptiko baripe, na e oficialo istoria; avrijal e gregorian bershen −1999 dži 3000 na del rezultato.
- O maya kalendar xasnarel e korelația GMT (584283); si aver korelații ando literatura. O evreiko kalendar si o aritmetiko (katar o bers 1).
- O Mars Sol Date si sikado vaś 00:00 UT le datasqe so alosardan; ΔT si approximime polinomença (greșala tel jekh minuta vaś 1600–2100; e nesigurancia barol avrijal kadava limit).
- E data le adoptiaqi le gregorian kalendareqi avrijal e Rumunia nai ande; kodola mark-ime “neverificate” si te konfirmin ande e primare źrodla.

## Del ratyardimata ande 5 minuta

1. Ker fork kale repozitoriesqo.
2. Kopiisar `data/calendars/example.json` ande `data/calendars/` thaj editisar les.
3. Kherav `python scripts/validate.py`.
4. Putar jekh pull request — e data-ngi kontribuția na trubun programare.
5. Te ćhives jekh kalendar, pis `plugins/<id>.js` thaj lesqe testurya, pale kherav `npm test` thaj `node scripts/build.mjs` (dik `CONTRIBUTING.md`).

## Šukar anglune taskurya

Dik `ISSUES_GOOD_FIRST.md` vaś taskurya gata.

## Licența

Kodo: MIT. E data so dine: phen lengo źrodlo; si dine tel e ista licența, ako o fișier na phenel aver.

## Ajutor

Ako kadava proiekto si ushtaripe, šaj [kines man jekh kafa](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuitorya

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Ćhiv tut korkoro le `@all-contributors please add @you for data` ando pull request-i.
