# Özgerişler jurnalı

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · **Qırımtatarca** · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Fixed
- Ay körünişi: tarih yazğandan soñ ‹ › (yaki «Copy» tüymesine) ilk basuv yoqola edi, çünki saadan çıqmaq saifeni sıçqan tüşirgen ve çıqarğan arasında yañıdan çizdiriy edi; saife endi yalıñız tarih aqiqaten özgergende yañıdan çizdirile.

### Changed
- fff-kit 1.8.1: brauzer saqlavnı bloklağanda yaki saqlav olmağanda (`localStorage`/`sessionStorage` hata ata yaki yoq), saife toqtamaq yerine muvaqqat yad içindeki saqlav ile başlana; saife qapatılğanından soñ malümat saqlanmay.
- fff-kit 1.8.1: kiçik kontrollerni 44 px'ke büyütken rehber endi saife gövdesiniñ ve ata ögeniñ enini de ölçe, bunıñ içün tüyme sırası ekrannıñ tışına çıqamaz (büyütüv toplamnı çoq keniş yapacaq olsa, toplam tuqunılmay qala).

## [0.2.0] - 2026-11-17

### Added
- On bir takvim arasında çalışqan çevirgiç (Gregorian, Julian, Tüzetilgen Julian, İbrani, Hicri tablisaviy, Fars, Kopt, Habeş, Çin ay-küneş, Maya, Mars Sol Date), er biri içün sınalğan bir plugin.
- İkinci takvimli ay körünişi, Romen eski/yañı üslüp notları, Batı ve Pravoslav Paskalya, Çin küneş devirleri ve Yañı Yıl, ve `data/calendars/` esasında atlas.
- Sekiz tilde interfeys (er tilniñ tarih sırası ile), qara ve açıq temalar, klaviatura ve ekran oquyıcı desteği, mobil yerleşim.
- Sınavlar: plugin'ler, motor, malümat ve tercimeler içün `node --test`; hub'da brauzer sınavları (cümle tiller, erişilebilirlik, zararlı kirdiler, aralıqtan tışqarı tarihler).
- `src/`, `plugins/` ve `scripts/build.mjs`: bir `index.html` endi çeşmelerden yığıla, ve `--check` onı tekşere.
- ISSUES_GOOD_FIRST ve CODE_OF_CONDUCT sekiz tilniñ cümlesine tercime etildi.
- İngliz, Romen, Fransuz, İtalyan, İspan, Portugal, Alman ve Macar tillerindeki README: vaziyet ve planlanğan çerçeve bölükleri (`ISSUES_GOOD_FIRST.md` esasında).
- Qurulabilir (PWA): `manifest.webmanifest`, `sw.js` ve paylaşılğan kit (`fff-kit/pwa`) yarattığı ikonlar; saife HTTPS üzerinde ilk ziyaretten soñ oflayn çalışa.

### Changed
- `data/calendars/example.json` endi Fransuz İnqilâp takvimini (daha plugin yoq) iştirakçiler içün şablon olaraq tasvirley.
- İş aqımı Ubuntu 26.04 ve Node.js 26 üzerinde çalışa ve sınavlarnı ve yığım tekşerüvini de çalıştıra.

## [0.1.0] - 2026-11-13

### Added
- İptidaiy iskelet: yapı, malümat şeması yaki ilk nümuneler, sekiz tilde hisse rehberleri.
