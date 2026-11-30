# Συνεισφορά — CALENDARIUM

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · **Ελληνικά** · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Έκδοση: 0.2.1 · Τελευταία ενημέρωση: 2026-11-20

1. Κάντε fork αυτό το αποθετήριο.
2. Αντιγράψτε το `data/calendars/example.json` στο `data/calendars/` και επεξεργαστείτε το.
3. Εκτελέστε `python scripts/validate.py`.
4. Ανοίξτε ένα pull request — οι συνεισφορές δεδομένων δεν χρειάζονται προγραμματισμό.

## Κανόνες

- Μία εγγραφή = ένα αρχείο.
- Αναφέρετε πάντα πηγή.
- Συνεισφέρετε μόνο υλικό που μπορείτε νόμιμα να μοιραστείτε (χωρίς αντιγραμμένο κείμενο υπό πνευματικά δικαιώματα).
- Να είστε ευγενικοί: βλ. τον Κώδικα Δεοντολογίας.

## Προσθήκη plugin ημερολογίου

1. Προσθέστε το `data/calendars/<id>.json` (σχήμα στο `schema.json`) και εκτελέστε `python scripts/validate.py`.
2. Γράψτε το `plugins/<id>.js` ως ενότητα ES (σύνταξη ES2017, χωρίς imports) που εξάγει `id`, `fields` και:
   - `toJD(...fields)`: την Ιουλιανή Ημέρα στις 0h UT της ημερομηνίας, ή `NaN` αν η ημερομηνία δεν υπάρχει ή είναι εκτός εύρους·
   - `fromJD(jd)`: ένα αντικείμενο με τα ίδια πεδία (τα αριθμητικά πεδία είναι `NaN` εκτός του υποστηριζόμενου εύρους)·
   - `format(date, L)`: τη συμβολοσειρά εμφάνισης· τα `L.month(n)`, `L.era(year)`, `L.date(d, m, y)`, `L.t(key)` και `L.list(key)` προέρχονται από τη διεπαφή·
   - προαιρετικά `monthList(year, L)` → `[{v, n}]` και `monthTitle(year, month, leap, L)`.
3. Προσθέστε το id στα `ORDER` και `GROUPS` του `src/engine.mjs`, και τα κείμενα `cal_<id>`, `reg_<id>` και `rule_<id>` και στις οκτώ γλώσσες στο `src/i18n.mjs`.
4. Γράψτε δοκιμές στο `test/`: μετατροπές εκεί και πίσω σε μεγάλο εύρος και γνωστές ημερομηνίες από πηγή που αναφέρεται· εκτελέστε `npm test`.
5. Εκτελέστε `node scripts/build.mjs` και κάντε commit το αναπαραγόμενο `index.html` μαζί με το `src/`.
