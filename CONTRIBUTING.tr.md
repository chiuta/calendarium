# Katkıda bulunma — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · **Türkçe** · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Sürüm: 0.2.1 · Son güncelleme: 2026-11-20

1. Bu depoyu çatallayın (fork).
2. `data/calendars/example.json` dosyasını `data/calendars/` içine kopyalayın ve düzenleyin.
3. `python scripts/validate.py` çalıştırın.
4. Bir çekme isteği (pull request) açın — veri katkıları kodlama gerektirmez.

## Kurallar

- Bir girdi = bir dosya.
- Her zaman bir kaynak belirtin.
- Yalnızca yasal olarak paylaşabileceğiniz içerik katkılayın (telifli metin kopyalamayın).
- Nazik olun: bkz. Davranış Kuralları.

## Takvim eklentisi ekleme

1. `data/calendars/<id>.json` ekleyin (şema `schema.json` içindedir) ve `python scripts/validate.py` çalıştırın.
2. `plugins/<id>.js` dosyasını, `id`, `fields` ve şunları dışa aktaran bir ES modülü olarak (ES2017 sözdizimi, import yok) yazın:
   - `toJD(...fields)`: tarihin 0h UT'deki Jülyen Günü veya tarih yoksa ya da aralık dışındaysa `NaN`;
   - `fromJD(jd)`: aynı alanlara sahip bir nesne (sayısal alanlar desteklenen aralığın dışında `NaN` olur);
   - `format(date, L)`: görüntülenen dizge; `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` ve `L.list(key)` arayüzden gelir;
   - isteğe bağlı olarak `monthList(year, L)` → `[{v, n}]` ve `monthTitle(year, month, leap, L)`.
3. Kimliği `src/engine.mjs` içindeki `ORDER` ve `GROUPS` alanlarına ekleyin ve `cal_<id>`, `reg_<id>` ve `rule_<id>` metinlerini `src/i18n.mjs` içinde sekiz dilin hepsine ekleyin.
4. `test/` içinde testler yazın: uzun bir aralıkta gidiş-dönüşler ve belirtilmiş bir kaynaktan bilinen tarihler; `npm test` çalıştırın.
5. `node scripts/build.mjs` çalıştırın ve yeniden üretilen `index.html` dosyasını `src/` ile birlikte commit'leyin.
