# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Sürüm: 0.2.1 · Son güncelleme: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Dünya takvimlerinin bir atlası ve dönüştürücüsü; her takvim için bir eklenti.

Trade-free: izleme yok, reklam yok, hesap yok, çevrimdışı çalışır.

## Durum

Alfa, kullanılabilir: dönüştürücü, ay görünümü, Rumen tarih notları ve atlas tek bir `index.html` dosyasında çalışır (çevrimdışı açın, sunucu gerekmez). On bir takvim, testleriyle birlikte eklenti olarak uygulanmıştır; sınırlar aşağıda listelenmiştir.

## Ne yapar

- Herhangi bir takvimde bir tarih yazın, aynı günü diğerlerinin hepsinde görün: Gregoryen, Jülyen, Düzeltilmiş Jülyen (Milanković), İbrani, Hicri (tablo esaslı), Fars (Güneş Hicri), Kıpti, Etiyopya, Çin ay-güneş takvimi (artık aylarla), Maya (Uzun Sayım, Tzolk’in, Haab’) ve Mars Sol Tarihi.
- Jülyen Günü, Değiştirilmiş Jülyen Günü, haftanın günü, ISO haftası, yılın günü ve 1970-01-01 tarihinden bu yana geçen gün sayısı.
- Her günün altında ikinci bir takvim bulunan ay görünümü; bir güne tıklayarak onu dönüştürün.
- Rumen notları: eski stil / yeni stil ve gün farkı, Eski Krallık'ta 1919'daki geçiş, Transilvanya, Banat ve Bukovina üzerine bir not, Batı ve Ortodoks Paskalyası.
- Seçilen yıl için Çin güneş terimleri ve Yeni Yıl; `data/calendars/*.json` dosyalarından oluşturulan bir takvim atlası.
- Sekiz dilde arayüz, koyu ve açık temalar, klavyeyle erişilebilir; ağ yok, izleme yok.
- Uygulama olarak kurulabilir ve HTTPS üzerinden sunulduğunda ilk ziyaretten sonra çevrimdışı kullanılabilir (bir service worker sayfayı saklar; başka hiçbir şey saklanmaz veya gönderilmez). İndirilmiş bir dosyadan açıldığında kurulum olmadan aynı şekilde çalışır.

## Nasıl çalışır

- `plugins/<id>.js`: her takvim için bir ES modülü (`toJD`, `fromJD`, `format`, `fields`); sözleşme `CONTRIBUTING.md` içinde açıklanmıştır.
- `src/engine.mjs` saf mantıktır (DOM yok); `src/ui.js`, `src/i18n.mjs` ve `src/app.css` arayüzü içerir.
- `node scripts/build.mjs` her şeyi tek bir `index.html` dosyasında birleştirir (`--check` ise bunun `src/` ile eşleştiğini doğrular).
- `npm test` testleri çalıştırır: uzun aralıklarda gidiş-dönüş dönüşümleri, bilinen tarihsel tarihler ve aralık dışı korumalar. Geliştirme için Node.js 24 veya daha yenisi gerekir; sayfanın kendisi yalnızca ES2017 destekleyen bir tarayıcı ister.
- `manifest.webmanifest`, `sw.js` ve simgeler, ortak takım aracılığıyla (`src/app.json` içindeki `pwa`) `node scripts/build.mjs` tarafından üretilir; `--check` bunları da doğrular ve `npm test` manifestonun, service worker sürümünün ve CSP'nin sayfayla eşleştiğini denetler.

## Sınırlar, açıkça söylenmiş

- Hicri takvim TABLO ESASLI (aritmetik) olandır; gözlemsel veya Umm al-Qura takvimi 1–2 gün farklı olabilir. Hicri 1. yıldan önce sonuç vermez.
- Fars takvimi, Gregoryen 1001–2999 yılları için astronomik olarak hesaplanır (Meeus ekinoksu, Tahran öğle vakti); bu aralığın dışında sonuç vermez.
- Çin takvimi Pekin saatini kullanır (1929'dan önce yerel ortalama zaman) ve 26 Yeni Yıl tarihine (1984–2034) ve 21 artık aya (1984–2039) karşı doğrulanmıştır; 1645'ten önce resmî tarih değil, geriye dönük (proleptik) bir uzantıdır; Gregoryen −1999 ile 3000 yılları dışında sonuç vermez.
- Maya takvimi GMT korelasyonunu (584283) kullanır; literatürde başka korelasyonlar da vardır. İbrani takvimi aritmetik olandır (1. yıldan itibaren).
- Mars Sol Tarihi, seçilen tarihin 00:00 UT anı için gösterilir; ΔT polinomlarla yaklaşık olarak hesaplanır (1600–2100 için hata bir dakikanın altındadır; bu aralığın dışında belirsizlik artar).
- Gregoryen takvimin Romanya dışındaki kabul tarihleri dahil değildir; “doğrulanmadı” olarak işaretlenenler birincil kaynaklardan doğrulanmalıdır.

## 5 dakikada katkıda bulunun

1. Bu depoyu fork edin.
2. `data/calendars/example.json` dosyasını `data/calendars/` içine kopyalayın ve düzenleyin.
3. `python scripts/validate.py` komutunu çalıştırın.
4. Bir pull request açın — veri katkıları için kod yazmak gerekmez.
5. Bir takvim eklemek için `plugins/<id>.js` dosyasını ve testlerini yazın, ardından `npm test` ve `node scripts/build.mjs` komutlarını çalıştırın (bkz. `CONTRIBUTING.md`).

## İyi ilk görevler

Hazır görevler için `ISSUES_GOOD_FIRST.md` dosyasına bakın.

## Lisans

Kod: Apache-2.0. Katkı verileri: kaynağını belirtin; dosya aksini söylemedikçe aynı lisansla yayımlanır.

## Destek

Bu proje işinize yarıyorsa [bana bir kahve ısmarlayabilirsiniz](https://buymeacoffee.com/echo.of.the.strings).

## Katkıda bulunanlar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pull request'inizde `@all-contributors please add @you for data` yazarak kendinizi ekleyin.
