# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versiya: 0.2.1 · Soñki yañartuv: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Dünya taqvimleriniñ atlası ve çeviricisi; er taqvim içün bir eklenti.

Trade-free: közetüv yoq, reklama yoq, hesap yoq, internetsiz çalışa.

## Vaziyet

Alfa, qullanuvğa yaraqlı: çevirici, ay körünişi, Romaniya tarih añlatmaları ve atlas yalıñız `index.html` içinde çalışa (internetsiz açıñız, server kerek degil). On bir taqvim sınavları ile birlikte eklenti olaraq amelge ashırıldı; çekler aşağıda keltirilgen.

## Ne yapa

- Qaysı taqvimde olsa bir tarih yazıñız ve ayní künni digerlerniñ episinde körüñiz: Grigoriy, Yulian, Tüzetilgen Yulian (Milanković), Yahudiy, Hicriy (cedvel esaslı), Fars (Quyaş Hicriy), Qıptiy, Habeş, Çin ay-quyaş taqvimi (artıq aylarnen), Maya (Uzun Sayım, Tzolk’in, Haab’) ve Mars Sol Tarihi.
- Yulian Küni, Deñiştirilgen Yulian Küni, afta küni, ISO aftası, yıl küni ve 1970-01-01 kününden berli keçken kün sayısı.
- Er künniñ astında ekinci taqvim olğan ay körünişi; bir künni çevirmek içün üzerine basıñız.
- Romaniya añlatmaları: eski üslüp / yañı üslüp ve kün farqı, Eski Qıralığda 1919 keçişi, Transilvaniya, Banat ve Bukovina aqqında añlatma, Batı ve Ortodoks Paskalyası.
- Saylanğan yıl içün Çin quyaş terminleri ve Yañı Yıl; `data/calendars/*.json` dosyalarından yapılğan taqvimler atlası.
- Sekiz tilde interfeys, qara ve yaruq temalar, klaviatura ile qullanıla bile; tarmaq yoq, közetüv yoq.
- Uygulama olaraq quruluşı mümkün ve HTTPS ile berilgende ilk ziyaretten soñ internetsiz mevcut (service worker sayfanı saqlay; başqa bir şey saqlanmay ya da yollanmay). Endirilgen dosyadan açılğanda quruluşsız ayní şekilde çalışa.

## Nasıl çalışa

- `plugins/<id>.js`: er taqvim içün bir ES modul (`toJD`, `fromJD`, `format`, `fields`); mukavele `CONTRIBUTING.md` içinde tarif etilgen.
- `src/engine.mjs` sade mantıqtır (DOM yoq); `src/ui.js`, `src/i18n.mjs` ve `src/app.css` interfeysni ihtiva eteler.
- `node scripts/build.mjs` er şeyni yalıñız `index.html` içine cıya (`--check` onıñ `src/` ile uyğun kelgenini tekşere).
- `npm test` sınavlarnı çalıştıra: uzun aralıqlarda ketip-kelüv çevirimleri, belli tarihiy tarihler ve aralıq daşı qorumalar. Inkişaf içün Node.js 24 yaki daa yañısı kerek; sayfanıñ özü yalıñız ES2017 añlağan brauzer ister.
- `manifest.webmanifest`, `sw.js` ve işaretler ortaq cıyma (`src/app.json` içindeki `pwa`) vasıtasınen `node scripts/build.mjs` tarafından yapıla; `--check` olarnı da tekşere ve `npm test` manifestniñ, service worker versiyasınıñ ve CSP’niñ sayfa ile uyğun kelgenini yoqlay.

## Çekler, açıq aytılğan

- Hicriy taqvim CEDVEL esaslı (aritmetik) olğanıdır; közetüvge dayanğan yaki Umm al-Qura taqvimi 1–2 kün farqlı ola bile. Hicriy 1-nci yıldan evel netice bermey.
- Fars taqvimi 1001–2999 Grigoriy yılları içün astronomik olaraq esaplana (Meeus ekinoksı, Tehran tüş vaqtı); bu aralıqtan daşında netice bermey.
- Çin taqvimi Pekin saatını qullana (1929-dan evel yerli ortaça vaqıt) ve 26 Yañı Yıl tarihine (1984–2034) ve 21 artıq aya (1984–2039) qarşı tekşerilgen; 1645-ten evel resmiy tarih degil, keriye devam etilgen uzatuvdır; −1999 ile 3000 arasındaki Grigoriy yıllarından daşında netice bermey.
- Maya taqvimi GMT korrelyatsiyasını (584283) qullana; edebiyatta başqa korrelyatsiyalar da bar. Yahudiy taqvimi aritmetik olğanıdır (1-nci yıldan başlap).
- Mars Sol Tarihi saylanğan tarihniñ 00:00 UT vaqtı içün köstere; ΔT polinomlarnen taqribiy esaplana (1600–2100 içün hata bir daqiqadan az; bu aralıqtan daşında belisizlik büyüy).
- Romaniyadan daşında Grigoriy taqvimini qabul etüv tarihleri kirmey; “tasdiqlanmağan” dep işaretlengenler birinci menbalardan tasdiqlanmalı.

## 5 daqiqada yardım etiñiz

1. Bu depoğa fork yapıñız.
2. `data/calendars/example.json` dosyasını `data/calendars/` içine köçüriñiz ve tüzetiñiz.
3. `python scripts/validate.py` çalıştırıñız.
4. Pull request açıñız — malümat yardımı programlaştırmanı talap etmey.
5. Taqvim qoşmaq içün `plugins/<id>.js` ve onıñ sınavlarını yazıñız, soñra `npm test` ve `node scripts/build.mjs` çalıştırıñız (qarañız `CONTRIBUTING.md`).

## Yahşı ilk işler

Azır işler içün `ISSUES_GOOD_FIRST.md` dosyasına qarañız.

## Ruhsat

Kod: MIT. Yardım etilgen malümat: menbasını körsetiñiz; dosya başqa türlü aytmasa, ayní ruhsat altında çıqarıla.

## Destek

Bu proyekt faydalı olsa, [maña bir qave aldırabilirsiñiz](https://buymeacoffee.com/echo.of.the.strings).

## Yardım etkenler

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pull request’iñizde `@all-contributors please add @you for data` yazıp özüñizni qoşuñız.
