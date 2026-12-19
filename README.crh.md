# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versiya: 0.2.1 · Soñki yañıruv: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Dünya taqvimleriniñ atlası ve çevirgiçi, er taqvim içün bir plugin.

Trade-free: taqipsiz, reklamsız, hesapsız, internetsiz çalışa.

## Vaziyet

Alfa, qullanıla bile: çevirgiç, ay körünişi, rumen tarihleri haqqında notlar ve atlas bir `index.html` dosyasında çalışa (internetsiz açıñız, server kerekmey). On bir taqvim testlerinen beraber plugin olaraq yazılğan; sıñırlar aşağıda köstetilgen.

## Ne yapa

- Er angi taqvimde bir tarih yazıñız ve oşa künni diger taqvimlerniñ episinde köriñiz: Gregorian, Yulian, Tüzetilgen Yulian (Milanković), İvrit, Hicriy (cedvelli), Fars (Quyaş Hicriy), Kopt, Etiyopiya, Çin ay-quyaş taqvimi (kabise aylarınen), Maya (Uzun Esap, Tzolk’in, Haab’) ve Mars Sol Tarihi.
- Yulian küni, Deñiştirilgen Yulian küni, afta küni, ISO aftası, yılnıñ küni ve 1970-01-01 tarihinden berli künler.
- Er künniñ astında ekinci bir taqvimli ay körünişi; künge çertiñiz, ol çevirile.
- Rumen notları: eski stil / yañı stil ve künlerdeki ferq, Eski Qrallıqta 1919 senesindeki keçiş, Transilvaniya, Banat ve Bukovina haqqında not, Ğarb ve Pravoslav Paskalyası.
- Saylanğan yıl içün Çin quyaş terminleri ve Yañı Yıl; `data/calendars/*.json` dosyalarından qurulğan taqvimler atlası.
- Sekiz tilde interfeys, qaranğı ve yaruq temalar, klaviatura ile qullanıla bile; internetsiz, taqipsiz.
- Programma olaraq qurulıp bile ve HTTPS ile berilgende ilk ziyaretten soñ internetsiz de çalışa (service worker sayfanı saqlay; başqa iç bir şey saqlanmay ya da yollanmay). Yüklenip alınğan dosyadan açılğanda da aynı şekilde, qurulmadan çalışa.

## Nasıl çalışa

- `plugins/<id>.js`: er taqvim içün bir ES modulü (`toJD`, `fromJD`, `format`, `fields`); mukavele `CONTRIBUTING.md` dosyasında tarif etilgen.
- `src/engine.mjs` saf mantıqtır (DOM yoq); interfeysni `src/ui.js`, `src/i18n.mjs` ve `src/app.css` tutalar.
- `node scripts/build.mjs` er şeyni bir `index.html` dosyasına cem ete (`--check` ise onıñ `src/` ile tuğra kelgenini tekşere).
- `npm test` testlerni çalıştıra: uzun aralıqlarda ileri-geri çevirüvler, belli tarihiy künler ve aralıq haricindeki qorçalavlar. Inkişaf içün Node.js 24 yaki daa yañı kerek; sayfanıñ özüne tek ES2017 destekleyen brauzer kerek.
- `manifest.webmanifest`, `sw.js` ve işaretçikler `node scripts/build.mjs` tarafından ortaq küt (`src/app.json` içindeki `pwa`) vastasınen yaratıla; `--check` olarnı da tekşere, `npm test` ise manifestniñ, service worker versiyasınıñ ve CSP'niñ sayfa ile tuğra kelgenini tekşere.

## Sıñırlar, açıq aytılğan

- Hicriy taqvim CEDVELLI (aritmetik) olıp, közetilgen yaki Umm al-Qura taqvimi 1–2 kün ferq etip bile. Hicriy 1-nci yıldan evel netice bermey.
- Fars taqvimi Gregorian 1001–2999 yıllar içün astronomik olaraq esaplana (Meeus ekinoksı, Tahran kün ortası); bu aralıqtan tışarıda netice bermey.
- Çin taqvimi Pekin vaqtını qullana (1929 yılğa qadar mahalliy ortaça vaqıt) ve 26 Yañı Yıl tarihine (1984–2034) ve 21 kabise ayğa (1984–2039) qarşı tekşerilgen; 1645 yılğa qadar bu resmiy tarih degil, evelgi vaqıtqa uzatılğan (proleptik) devamdır; Gregorian −1999 ilâ 3000 yılları tışarısında netice bermey.
- Maya taqvimi GMT korrelyatsiyasını (584283) qullana; edebiyatta diger korrelyatsiyalar da bar. İvrit taqvimi aritmetik olğanıdır (1-nci yıldan).
- Mars Sol Tarihi saylanğan künniñ 00:00 UT vaqtı içün köstere; ΔT polinomlar ile yaqınlaştırıla (1600–2100 içün hata bir daqiqadan az; bu aralıqtan tışarıda anıqsızlıq arta).
- Gregorian taqvimniñ Romaniyadan tışarıdaki qabul etilüv tarihleri qoşulmağan; “tekşerilmegen” dep belgilengenleri birinci menbalardan tasdiqlanmalı.

## 5 daqiqada qatılıñız

1. Bu repozitoriyni fork etiñiz.
2. `data/calendars/example.json` dosyasını `data/calendars/` ğa köçüriñiz ve tüzetiñiz.
3. `python scripts/validate.py` komandasını çalıştırıñız.
4. Pull request açıñız — malümat qatqıları içün programma yazmaq kerekmey.
5. Taqvim qoşmaq içün `plugins/<id>.js` ve onıñ testlerini yazıñız, soñra `npm test` ve `node scripts/build.mjs` çalıştırıñız (bax: `CONTRIBUTING.md`).

## Başlamaq içün yaqşı vazifeler

Azır vazifeler içün `ISSUES_GOOD_FIRST.md` dosyasına baqıñız.

## Litsenziya

Kod: Apache-2.0. Qatılğan malümat: menbasını kösteriñiz; dosya başqa türlü aytmasa, aynı litsenziya ile yayınlana.

## Destek

Bu proyekt sizge faydalı olsa, [maña qave alıp bilesiñiz](https://buymeacoffee.com/echo.of.the.strings).

## Qatılıcılar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pull request’iñizde `@all-contributors please add @you for data` yazıp özüñizni qoşuñız.
