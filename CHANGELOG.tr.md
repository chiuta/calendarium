# Changelog

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · **Türkçe** · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Biçim: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Fixed
- Ay görünümü: bir tarih yazıldıktan sonra ‹ › düğmelerine (veya bir «Kopyala» düğmesine) yapılan ilk basış kayboluyordu; çünkü alandan çıkmak, fare basışı ile bırakışı arasında sayfayı yeniden çiziyordu; sayfa artık yalnızca tarih gerçekten değiştiğinde yeniden çiziliyor.

### Changed
- fff-kit 1.8.1: tarayıcı depolamayı engellediğinde veya depolama bulunmadığında (`localStorage`/`sessionStorage` hata verir veya yoktur), sayfa artık durmak yerine geçici bellek içi depolamayla başlar; sayfa kapatıldıktan sonra veriler korunmaz.
- fff-kit 1.8.1: küçük denetimleri 44 px'e büyüten kılavuz artık sayfa gövdesinin ve üst öğenin genişliğini de ölçer; böylece bir düğme sırası ekranın dışına taşamaz (büyütme grubu çok genişletecekse grup olduğu gibi bırakılır).

## [0.2.0] - 2026-11-17

### Added
- On bir takvim arasında çalışan bir dönüştürücü (Gregoryen, Jülyen, Gözden Geçirilmiş Jülyen, İbrani, tablolu Hicri, Fars, Kıpti, Etiyopya, Çin ay-güneş, Maya, Mars Sol Tarihi), her biri için test edilmiş bir eklenti.
- İkinci bir takvimli ay görünümü, Rumence eski/yeni stil notları, Batı ve Ortodoks Paskalyası, Çin güneş terimleri ve Yeni Yılı ve `data/calendars/` içinden derlenen bir atlas.
- Sekiz dilde arayüz (her dilin tarih sırasıyla), koyu ve açık temalar, klavye ve ekran okuyucu desteği, mobil yerleşim.
- Testler: eklentiler, motor, veri ve çeviriler için `node --test`; hub'da tarayıcı testleri (tüm diller, erişilebilirlik, düşmanca girdiler, aralık dışı tarihler).
- `src/`, `plugins/` ve `scripts/build.mjs`: tek `index.html` artık kaynaklardan derleniyor ve `--check` bunu doğruluyor.
- ISSUES_GOOD_FIRST ve CODE_OF_CONDUCT sekiz dilin hepsine çevrildi.
- İngilizce, Rumence, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca README: durum ve planlanan kapsam bölümleri (`ISSUES_GOOD_FIRST.md` içinden türetilmiştir).
- Kurulabilir (PWA): `manifest.webmanifest`, `sw.js` ve paylaşılan kit (`fff-kit/pwa`) tarafından üretilen simgeler; sayfa, HTTPS üzerinden ilk ziyaretten sonra çevrimdışı çalışır.

### Changed
- `data/calendars/example.json` artık katkıda bulunanlar için şablon olarak Fransız Cumhuriyet takvimini (henüz eklenti yok) tanımlıyor.
- İş akışı Ubuntu 26.04 ve Node.js 26 üzerinde çalışır ve ayrıca testleri ile derleme denetimini çalıştırır.

## [0.1.0] - 2026-11-13

### Added
- İlk iskelet: yapı, veri şeması veya ilk örnekler, sekiz dilde katkı rehberleri.
