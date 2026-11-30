# CALENDARIUM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Sürüm: 0.2.1 · Son güncelleme: 2026-11-22

🌐 https://calendarium.chiuta.ro

> Dünyanın takvimlerinin atlası ve çeviricisi; her takvim için bir eklenti.

Trade-free: izleme yok, reklam yok, hesap yok, çevrimdışı çalışır.

## Durum

Alfa, kullanılabilir: çevirici, ay görünümü, Romanya tarih notları ve atlas tek `index.html` içinde çalışır (çevrimdışı açın, sunucu gerekmez). On bir takvim testleriyle birlikte eklenti olarak uygulanmıştır; sınırlar aşağıda listelenmiştir.

## Ne yapar

- Herhangi bir takvimde bir tarih yazın ve aynı günü diğerlerinin hepsinde görün: Gregoryen, Jülyen, Düzeltilmiş Jülyen (Milanković), İbrani, Hicri (tablo esaslı), Fars (Güneş Hicrisi), Kıpti, Habeş, Çin ay-güneş takvimi (artık aylarla), Maya (Uzun Sayım, Tzolk’in, Haab’) ve Mars Sol Tarihi.
- Jülyen Günü, Değiştirilmiş Jülyen Günü, haftanın günü, ISO haftası, yılın günü ve 1970-01-01’den bu yana geçen gün sayısı.
- Her günün altında ikinci bir takvimin yer aldığı ay görünümü; bir günü çevirmek için üzerine tıklayın.
- Romanya notları: eski takvim / yeni takvim ve gün farkı, Eski Krallık’ta 1919 geçişi, Transilvanya, Banat ve Bukovina üzerine bir not, Batı ve Ortodoks Paskalyası.
- Seçilen yıl için Çin güneş terimleri ve Yeni Yıl; `data/calendars/*.json` dosyalarından oluşturulan bir takvim atlası.
- Sekiz dilde arayüz, koyu ve açık temalar, klavyeyle erişilebilir; ağ yok, izleme yok.
- Uygulama olarak yüklenebilir ve HTTPS üzerinden sunulduğunda ilk ziyaretten sonra çevrimdışı kullanılabilir (bir service worker sayfayı saklar; başka hiçbir şey saklanmaz veya gönderilmez). İndirilmiş bir dosyadan açıldığında yükleme olmadan aynı şekilde çalışır.

## Nasıl çalışır

- `plugins/<id>.js`: her takvim için bir ES modülü (`toJD`, `fromJD`, `format`, `fields`); sözleşme `CONTRIBUTING.md` içinde anlatılmıştır.
- `src/engine.mjs` saf mantıktır (DOM yok); `src/ui.js`, `src/i18n.mjs` ve `src/app.css` arayüzü içerir.
- `node scripts/build.mjs` her şeyi tek `index.html` içinde birleştirir (`--check` bunun `src/` ile eşleştiğini doğrular).
- `npm test` testleri çalıştırır: uzun aralıklarda gidiş-dönüş çevirimleri, bilinen tarihsel tarihler ve aralık dışı korumalar. Geliştirme için Node.js 24 veya daha yenisi gerekir; sayfanın kendisi yalnızca ES2017 destekleyen bir tarayıcı ister.
- `manifest.webmanifest`, `sw.js` ve simgeler, ortak takım (`src/app.json` içindeki `pwa`) aracılığıyla `node scripts/build.mjs` tarafından üretilir; `--check` bunları da doğrular ve `npm test` manifestin, service worker sürümünün ve CSP’nin sayfayla eşleştiğini denetler.

## Sınırlar, açıkça söylenmiş

- Hicri takvim TABLO esaslı (aritmetik) olandır; gözleme dayalı veya Ümmülkura takvimi 1–2 gün farklı olabilir. Hicri 1. yıldan önce sonuç vermez.
- Fars takvimi, 1001–2999 Gregoryen yılları için astronomik olarak hesaplanır (Meeus ekinoksu, Tahran öğle vakti); bu aralığın dışında sonuç vermez.
- Çin takvimi Pekin saatini kullanır (1929’dan önce yerel ortalama zaman) ve 26 Yeni Yıl tarihine (1984–2034) ile 21 artık aya (1984–2039) karşı denetlenmiştir; 1645’ten önce resmî tarih değil, geriye dönük bir uzatmadır; −1999 ile 3000 arasındaki Gregoryen yılların dışında sonuç vermez.
- Maya takvimi GMT korelasyonunu (584283) kullanır; literatürde başka korelasyonlar da vardır. İbrani takvimi aritmetik olandır (1. yıldan itibaren).
- Mars Sol Tarihi, seçilen tarihin 00:00 UT’si için gösterilir; ΔT polinomlarla yaklaşık hesaplanır (1600–2100 için hata bir dakikanın altında; bu aralığın dışında belirsizlik artar).
- Romanya dışındaki Gregoryen takvimi benimseme tarihleri dahil değildir; “doğrulanmamış” olarak işaretlenenler birincil kaynaklardan doğrulanmalıdır.

## 5 dakikada katkıda bulunun

1. Bu depoyu fork edin.
2. `data/calendars/example.json` dosyasını `data/calendars/` içine kopyalayın ve düzenleyin.
3. `python scripts/validate.py` çalıştırın.
4. Bir pull request açın — veri katkıları kodlama gerektirmez.
5. Bir takvim eklemek için `plugins/<id>.js` dosyasını ve testlerini yazın, ardından `npm test` ve `node scripts/build.mjs` çalıştırın (bkz. `CONTRIBUTING.md`).

## İyi ilk görevler

Hazır görevler için `ISSUES_GOOD_FIRST.md` dosyasına bakın.

## Lisans

Kod: MIT. Katkıda bulunulan veriler: kaynağını belirtin; dosya aksini söylemedikçe aynı lisansla yayımlanır.

## Destek

Bu proje işinize yarıyorsa [bana bir kahve ısmarlayabilirsiniz](https://buymeacoffee.com/echo.of.the.strings).

## Katkıda bulunanlar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pull request’inizde `@all-contributors please add @you for data` yazarak kendinizi ekleyin.
