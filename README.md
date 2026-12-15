# Yahyas Lernseite

Nachhilfe-Webseite zur Vorbereitung auf Klassenarbeiten (8. Klasse Gymnasium, NRW).
Fächer: Mathematik, Französisch (À plus! 2, Cornelsen), Deutsch, Englisch, Biologie, Chemie.

- Interaktive Übungstests mit **sofortiger Rückmeldung** und kurzer Erklärung zu jeder Frage
- **Regeln** zum Nachlesen vor dem Test und **Spickzettel** zum Ausdrucken
- Bei Französisch: Sonderzeichen-Tasten (é, è, ç …) und Hinweis „Fast! Achte auf die Akzente“
- Am Ende: Ergebnis, Fehlerliste und „Nur Fehler wiederholen“
- Bestes Ergebnis pro Test wird auf dem Gerät gespeichert (kein Konto nötig)
- **Motivation:** XP-Punkte und 9 Level (Anfänger bis Legende), Lern-Serie mit einem Joker pro Woche, 7 Abzeichen, Konfetti bei 100 %
- **Meine Fehler:** jede falsche Antwort wird gemerkt und kann gezielt geübt werden; sie verschwindet erst nach 2× richtig an verschiedenen Tagen
- **Vorlesen:** 🔊-Knopf bei Französisch und Englisch (Aufgabe und Lösungssatz), über die Sprachausgabe des Geräts
- **Für Eltern:** Übersicht mit Tests pro Tag, Trefferquote, Serie, offenen Fehlern und Ergebnissen pro Test (Link unten auf jeder Seite)
- **Einstellungen:** Name für die Begrüßung, Lieblingsfarbe, Hell/Dunkel (oder wie das Gerät), Töne an/aus
- **Hausaufgabe oder Klassenarbeit:** jede Fachseite hat zwei Bereiche. „Hausaufgabe“ zeigt alle Kapitel aus dem Inhaltsverzeichnis des Schulbuchs mit den Übungen dazu (das aktuelle Kapitel ist markiert und änderbar). „Klassenarbeit vorbereiten“ zeigt alle Tests und die geplanten Arbeiten
- **Checkliste fotografieren:** die Schrift wird direkt auf dem Gerät erkannt (Tesseract.js, kein Server), die Themen werden mit den Buchkapiteln abgeglichen und passende Tests vorgeschlagen. Dazu Termin der Arbeit, Countdown auf der Startseite und ein Test-Vorschlag pro Tag
- **Deutsch-Schreibaufgaben:** Baupläne mit Schritten und Checkliste zum Abhaken (ohne Bewertung)
- **Weitermachen:** die App öffnet wieder dort, wo man war, im Test bei derselben Frage. Nach mehr als 7 Tagen nur als „Weitermachen“-Karte auf der Startseite
- Kennzeichnung der Herkunft: **„Aus dem Buch“** (mit Seitenangabe) oder **„Ergänzt (nicht aus dem Buch)“**
- Läuft als **installierbare App (PWA)** auf Handy, Tablet und PC und funktioniert danach auch offline

Kein Build-Schritt, keine Abhängigkeiten: reines HTML, CSS und JavaScript.

## Online stellen (GitHub Pages, kostenlos)

1. Im Repo auf **Settings → Pages** gehen.
2. Bei „Build and deployment“ als Source **Deploy from a branch** wählen, Branch **main**, Ordner **/ (root)**, speichern.
3. Nach ein bis zwei Minuten ist die Seite unter `https://didom79.github.io/Schule_Nachilfe/` erreichbar.

## Als App installieren

- **Android / Chrome / Edge:** Seite öffnen → Knopf „Als App installieren“ oben rechts, oder Menü ⋮ → „App installieren“.
- **iPhone / iPad (Safari):** Teilen-Symbol → „Zum Home-Bildschirm“.
- **Windows / Mac (Chrome, Edge):** Installieren-Symbol in der Adressleiste.

Danach startet die Seite wie eine App mit eigenem Symbol und läuft auch ohne Internet.

## Lokal ansehen

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

(Die Seite funktioniert auch per Doppelklick auf `index.html`, nur ohne Offline-Funktion.)

## Aufbau

```
index.html              Startseite, lädt alle Dateien
css/style.css           Aussehen
js/registry.js          Liste der Fächer + addTest()
js/app.js               Quiz-Logik, Seiten, Fortschritt, PWA
js/spiel.js             Punkte, Level, Lern-Serie, Abzeichen, Einstellungen
js/effekte.js           Konfetti und Töne
js/plan.js              Klassenarbeiten, Countdown, Tagesvorschlag, Weitermachen
js/erkennung.js         Abgleich des erkannten Checklisten-Texts mit den Buchkapiteln
content/<fach>.js       Die Tests, eine Datei pro Fach
content/kapitel.js      Kapitel der Schulbücher (aus den Inhaltsverzeichnissen) + Stichwörter
content/bauplaene.js    Baupläne + Checklisten für Deutsch-Schreibaufgaben
vendor/tesseract/       Texterkennung (Tesseract.js 7, Apache-2.0), wird erst beim ersten Foto geladen
manifest.webmanifest    App-Name und Symbole (PWA)
sw.js                   Offline-Speicher (Service Worker)
icons/                  App-Symbole
```

## Einen neuen Test anlegen

In der passenden Datei unter `content/` einen weiteren `addTest({...})`-Block einfügen:

```js
addTest({
  id: "franz-unite-2-vokabeln",          // eindeutig, ohne Leerzeichen
  fach: "franzoesisch",                   // mathe | franzoesisch | deutsch | englisch | biologie | chemie
  titel: "Unité 2: Vokabeln",
  beschreibung: "Kurzer Satz, worum es geht.",
  quelle: "buch",                         // "buch" = aus dem Buch, "lehrer" = aus Unterlagen vom Lehrer, "ergaenzt" = selbst ergänzt
  quellenangabe: "À plus! 2, Unité 2, S. 34",
  // kapitel: "m-3",                      // optional: Kapitel-ID aus content/kapitel.js (Französisch hat noch keine)
  art: "uebung",                          // optional: "uebung" (Hausaufgabe) oder "klassenarbeit"
  regeln: [
    { titel: "Regel", text: "Erklärung (HTML erlaubt)", beispiele: ["Beispiel 1", "Beispiel 2"] }
  ],
  fragen: [
    // Auswahl: richtig = Position in optionen (ab 0). Die Reihenfolge wird gemischt.
    { typ: "auswahl", frage: "…", optionen: ["A", "B", "C"], richtig: 0, erklaerung: "…", regel: 0 },
    // Richtig/Falsch
    { typ: "wahrfalsch", frage: "…", richtig: true, erklaerung: "…" },
    // Freie Eingabe: mehrere richtige Schreibweisen möglich
    { typ: "eingabe", frage: "J'___ (manger)", antworten: ["ai mangé"], sprache: "fr", erklaerung: "…" },
    // Zahl: Komma oder Punkt egal
    { typ: "zahl", frage: "2 + 3,5 = ?", richtig: 5.5, erklaerung: "…" }
  ],
  spickzettel: [
    { titel: "Abschnitt", punkte: ["Punkt 1", "Punkt 2"] }
  ]
});
```

Optionen für Fragen:

| Feld | Bedeutung |
| --- | --- |
| `regel` | Nummer der Regel (ab 0), die nach der Antwort zum Aufklappen gezeigt wird |
| `tipp` | Hinweis, den man vor dem Antworten aufklappen kann |
| `sprache: "fr"` | zeigt die Sonderzeichen-Tasten für Französisch |
| `grossKlein: true` | Groß-/Kleinschreibung zählt (z. B. Deutsch) |
| `ohneLeerzeichen: true` | Leerzeichen werden ignoriert (z. B. `y = 2x − 1`) |
| `toleranz` | erlaubte Abweichung bei `typ: "zahl"` |
| `quelle`, `quellenangabe` | Herkunft nur für diese eine Frage, falls sie vom Test abweicht |

Bei Antworten wird Groß-/Kleinschreibung standardmäßig ignoriert. Stimmt eine Antwort bis auf Akzente, zählt sie als falsch, aber mit dem Hinweis „Fast! Achte auf die Akzente“.

Ein **neues Fach** oder eine **neue Datei** in `content/`: in `index.html` als `<script>` eintragen und in `sw.js` in der Liste `DATEIEN` ergänzen. Bei Änderungen an `sw.js` die Versionsnummer `CACHE` hochzählen.

## Vokabeln (Französisch)

Die Wortlisten stehen in `content/vokabeln-fr.js` (abgetippt aus der Liste des mots von À plus! 2, S. 174–199).
Jede Gruppe wird mit `addVokabeln({ id, kapitel, titel, seite, woerter: [["le pont", "die Brücke"], …] })` angemeldet;
`js/vokabeln.js` baut daraus automatisch einen Test: erst Französisch → Deutsch ankreuzen, dann Deutsch → Französisch schreiben
(Nomen mit Artikel, fehlender Akzent zählt halb). Pro Runde kommen 10 zufällige Wörter dran.
Ein `*` vor dem französischen Wort heißt: nur ankreuzen. Wörter in einer Gruppe nicht umsortieren, neue nur hinten anhängen.

## Tests prüfen

```bash
node tools/check-content.js
```

Prüft alle Tests auf fehlende Felder, doppelte IDs und ungültige Antworten.

Die Regeln für Punkte, Level, Lern-Serie und Abzeichen prüfen:

```bash
node tools/check-spiel.js
```

Checklisten-Erkennung und Planung (Countdown, Tagesvorschlag, Weitermachen) prüfen:

```bash
node tools/check-erkennung.js
node tools/check-plan.js
```

## Englisch Unit 2 und „An Papa senden“ (Dezember 2026)

- `content/englisch-unit2.js`: Klassenarbeit Unit 2 nach der Concept Map des Lehrers (Mediation, Grammar, Creative Writing, Wissen). Hängt Baupläne an `BAUPLAENE` an und legt `LEHRERPLAENE` an (Karte „So ist die Arbeit aufgebaut“ im Reiter Klassenarbeit). Muss nach `content/bauplaene.js` geladen werden.
- Baupläne können zusätzlich `aufgabe`, `material`, `uebung` (Test-ID für Schritt 1), `ideen`, `hilfen`, `schreiben: { woerter }` (Schreibfeld, gespeichert in `lern-texte-v1`) und `muster` haben.
- `content/vokabeln-en.js`: `addVokabeln({ sprache: "en", ... })`, Test-IDs `engl-vok-<gruppe>`. Optional `quelle`/`quellenangabe`.
- `js/teilen.js`: „An Papa senden“ packt den Stand in einen Link (`#/papa/<code>`), kein Server. Papas Gerät merkt sich den letzten Stand (`lern-papa-v1`), Yahyas Gerät das Versanddatum (`lern-gesendet-v1`, Erinnerung sonntags). Prüfen: `node tools/check-teilen.js`.
