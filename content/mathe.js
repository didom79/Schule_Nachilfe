/* Mathematik – Tests */

addTest({
  id: "mathe-lineare-funktionen-1",
  fach: "mathe",
  kapitel: "m-2",
  art: "klassenarbeit",
  titel: "Lineare Funktionen: Steigung und y-Achsenabschnitt",
  beschreibung: "y = m·x + b lesen, Werte ausrechnen, Steigung aus zwei Punkten.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Die Funktionsgleichung y = m·x + b",
      text: "<b>m</b> ist die <b>Steigung</b>: Gehst du 1 nach rechts, gehst du m nach oben (oder nach unten, wenn m negativ ist). <b>b</b> ist der <b>y-Achsenabschnitt</b>: Dort schneidet die Gerade die y-Achse.",
      beispiele: ["y = 3x − 2 → m = 3, b = −2", "y = −0,5x + 4 → m = −0,5, b = 4", "y = 4 → m = 0 (waagerechte Gerade), b = 4"]
    },
    {
      titel: "Steigung aus zwei Punkten",
      text: "Für P(x₁|y₁) und Q(x₂|y₂) gilt: <span class=\"formel\">m = (y₂ − y₁) : (x₂ − x₁)</span>. Merksatz: „Höhenunterschied durch Seitenunterschied“.",
      beispiele: ["P(1|2), Q(3|8): m = (8 − 2) : (3 − 1) = 6 : 2 = 3"]
    },
    {
      titel: "Steigt oder fällt?",
      text: "m &gt; 0: Die Gerade <b>steigt</b>. m &lt; 0: Die Gerade <b>fällt</b>. m = 0: Die Gerade ist <b>waagerecht</b>. Geraden mit gleichem m sind <b>parallel</b>."
    },
    {
      titel: "Punktprobe und Nullstelle",
      text: "<b>Punktprobe:</b> x-Wert einsetzen und schauen, ob der y-Wert herauskommt. <b>Nullstelle:</b> y = 0 setzen und nach x auflösen.",
      beispiele: ["Liegt P(2|5) auf y = 3x − 1? 3·2 − 1 = 5 ✔", "Nullstelle von y = 2x − 6: 0 = 2x − 6 → x = 3"]
    }
  ],
  fragen: [
    { typ: "zahl", frage: "Wie groß ist die Steigung m von <span class=\"formel\">y = 3x − 2</span>?", richtig: 3, regel: 0,
      erklaerung: "Die Zahl vor dem x ist die Steigung: m = 3." },
    { typ: "zahl", frage: "Wie groß ist der y-Achsenabschnitt b von <span class=\"formel\">y = −0,5x + 4</span>?", richtig: 4, regel: 0,
      erklaerung: "Die Zahl ohne x ist der y-Achsenabschnitt: b = 4." },
    { typ: "zahl", frage: "Gegeben ist <span class=\"formel\">f(x) = 2x + 1</span>. Berechne f(3).", richtig: 7, regel: 0,
      tipp: "Setze 3 für x ein.", erklaerung: "f(3) = 2 · 3 + 1 = 6 + 1 = 7." },
    { typ: "auswahl", frage: "Welche Gerade <b>fällt</b>?", optionen: ["y = 2x + 1", "y = −3x + 2", "y = 0,5x", "y = 4"], richtig: 1, regel: 2,
      erklaerung: "Nur bei y = −3x + 2 ist die Steigung negativ (m = −3). y = 4 ist waagerecht." },
    { typ: "zahl", frage: "Berechne die Steigung der Geraden durch P(1|2) und Q(3|8).", richtig: 3, regel: 1,
      tipp: "m = (y₂ − y₁) : (x₂ − x₁)", erklaerung: "m = (8 − 2) : (3 − 1) = 6 : 2 = 3." },
    { typ: "zahl", frage: "Bei welchem x liegt die Nullstelle von <span class=\"formel\">y = 2x − 6</span>?", richtig: 3, regel: 3,
      erklaerung: "0 = 2x − 6 → 6 = 2x → x = 3." },
    { typ: "wahrfalsch", frage: "Der Punkt P(2|5) liegt auf der Geraden <span class=\"formel\">y = 3x − 1</span>.", richtig: true, regel: 3,
      erklaerung: "Punktprobe: 3 · 2 − 1 = 5. Der y-Wert passt, also liegt P auf der Geraden." },
    { typ: "eingabe", frage: "Schreibe die Gleichung der Geraden mit Steigung m = 2 und y-Achsenabschnitt b = −1. (Form: y = …)",
      antworten: ["y=2x-1", "f(x)=2x-1", "y=-1+2x"], ohneLeerzeichen: true, regel: 0,
      erklaerung: "Einfach einsetzen: y = m·x + b = 2x + (−1) = 2x − 1." },
    { typ: "auswahl", frage: "Zwei Geraden sind parallel, wenn sie …", optionen: ["die gleiche Steigung haben", "den gleichen y-Achsenabschnitt haben", "durch den Ursprung gehen", "beide steigen"], richtig: 0, regel: 2,
      erklaerung: "Gleiche Steigung = gleich steil = parallel. Der y-Achsenabschnitt verschiebt die Gerade nur nach oben oder unten." },
    { typ: "zahl", frage: "In einem Becken sind 20 Liter Wasser. Pro Minute kommen 3 Liter dazu. Wie viele Liter sind nach 5 Minuten drin?", richtig: 35, regel: 0,
      tipp: "Stelle y = m·x + b auf: m = 3 (pro Minute), b = 20 (Start).", erklaerung: "y = 3 · 5 + 20 = 15 + 20 = 35 Liter." }
  ],
  spickzettel: [
    { titel: "Funktionsgleichung", punkte: ["<b>y = m·x + b</b>", "m = Steigung (1 nach rechts → m nach oben)", "b = y-Achsenabschnitt (Schnitt mit der y-Achse)"] },
    { titel: "Steigung aus zwei Punkten", punkte: ["m = (y₂ − y₁) : (x₂ − x₁)", "Beispiel: (1|2), (3|8) → 6 : 2 = 3"] },
    { titel: "Steigt / fällt", punkte: ["m &gt; 0 steigt · m &lt; 0 fällt · m = 0 waagerecht", "gleiches m → parallel"] },
    { titel: "Rechnen", punkte: ["Funktionswert: x einsetzen", "Punktprobe: x einsetzen, y vergleichen", "Nullstelle: y = 0 setzen, nach x auflösen"] }
  ]
});

addTest({
  id: "mathe-binomische-formeln-1",
  fach: "mathe",
  kapitel: "m-3",
  art: "uebung",
  titel: "Terme, Ausmultiplizieren und binomische Formeln",
  beschreibung: "Terme zusammenfassen, Summen multiplizieren, die drei binomischen Formeln anwenden.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Gleichartige Terme zusammenfassen",
      text: "Nur Glieder mit <b>genau denselben Variablen</b> darf man addieren oder subtrahieren. Die Zahlen davor (Koeffizienten) werden verrechnet.",
      beispiele: ["3a + 5b − a + 2b = 2a + 7b", "4xy + 2x − xy = 3xy + 2x"]
    },
    {
      titel: "Summen multiplizieren",
      text: "<b>Jedes</b> Glied der ersten Klammer wird mit <b>jedem</b> Glied der zweiten Klammer multipliziert. Danach zusammenfassen.",
      beispiele: ["(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10", "3(x + 5) = 3x + 15"]
    },
    {
      titel: "Die drei binomischen Formeln",
      text: "1. <span class=\"formel\">(a + b)² = a² + 2ab + b²</span><br>2. <span class=\"formel\">(a − b)² = a² − 2ab + b²</span><br>3. <span class=\"formel\">(a + b)(a − b) = a² − b²</span>",
      beispiele: ["(x + 3)² = x² + 6x + 9", "(y − 4)² = y² − 8y + 16", "(m + 5)(m − 5) = m² − 25", "Achtung: (a + b)² ist <b>nicht</b> a² + b²!"]
    },
    {
      titel: "Ausklammern (Faktorisieren)",
      text: "Den gemeinsamen Faktor vor die Klammer ziehen. Probe: wieder ausmultiplizieren.",
      beispiele: ["6x + 9 = 3(2x + 3)", "x² − 10x + 25 = (x − 5)² (2. binomische Formel rückwärts)"]
    },
    {
      titel: "Geschickt rechnen",
      text: "Mit den binomischen Formeln lassen sich manche Aufgaben im Kopf rechnen.",
      beispiele: ["21² = (20 + 1)² = 400 + 40 + 1 = 441", "49 · 51 = (50 − 1)(50 + 1) = 2500 − 1 = 2499"]
    }
  ],
  fragen: [
    { typ: "eingabe", frage: "Fasse zusammen: <span class=\"formel\">3a + 5b − a + 2b</span>", antworten: ["2a+7b", "7b+2a"], ohneLeerzeichen: true, regel: 0,
      erklaerung: "a-Glieder: 3a − a = 2a. b-Glieder: 5b + 2b = 7b. Ergebnis: 2a + 7b." },
    { typ: "zahl", frage: "Berechne den Wert von <span class=\"formel\">2a + 3b</span> für a = 4 und b = −1.", richtig: 5, regel: 0,
      erklaerung: "2 · 4 + 3 · (−1) = 8 − 3 = 5." },
    { typ: "eingabe", frage: "Multipliziere aus und fasse zusammen: <span class=\"formel\">(x + 2)(x + 5)</span>",
      antworten: ["x²+7x+10", "x^2+7x+10", "x*x+7x+10"], ohneLeerzeichen: true, regel: 1,
      tipp: "Schreibe x² als x² oder x^2.",
      erklaerung: "x·x + x·5 + 2·x + 2·5 = x² + 5x + 2x + 10 = x² + 7x + 10." },
    { typ: "auswahl", frage: "Welcher Term ist gleich <span class=\"formel\">(a + b)²</span>?", optionen: ["a² + 2ab + b²", "a² + b²", "a² + ab + b²", "2a + 2b"], richtig: 0, regel: 2,
      erklaerung: "1. binomische Formel: (a + b)² = a² + 2ab + b². Das Mittelglied 2ab wird oft vergessen." },
    { typ: "auswahl", frage: "Welcher Term ist gleich <span class=\"formel\">(x − 3)²</span>?", optionen: ["x² − 6x + 9", "x² − 9", "x² + 9", "x² − 3x + 9"], richtig: 0, regel: 2,
      erklaerung: "2. binomische Formel: x² − 2·x·3 + 3² = x² − 6x + 9." },
    { typ: "auswahl", frage: "Welcher Term ist gleich <span class=\"formel\">(y + 4)(y − 4)</span>?", optionen: ["y² − 16", "y² + 16", "y² − 8y − 16", "y² + 8y + 16"], richtig: 0, regel: 2,
      erklaerung: "3. binomische Formel: (a + b)(a − b) = a² − b², also y² − 16." },
    { typ: "wahrfalsch", frage: "Es gilt: <span class=\"formel\">(a + b)² = a² + b²</span>", richtig: false, regel: 2,
      erklaerung: "Falsch! Es fehlt das Mittelglied: (a + b)² = a² + 2ab + b². Probe mit a = 1, b = 2: (1 + 2)² = 9, aber 1 + 4 = 5." },
    { typ: "zahl", frage: "Rechne geschickt: <span class=\"formel\">21²</span> = ?", richtig: 441, regel: 4,
      tipp: "21 = 20 + 1", erklaerung: "(20 + 1)² = 400 + 2·20·1 + 1 = 441." },
    { typ: "zahl", frage: "Rechne geschickt: <span class=\"formel\">49 · 51</span> = ?", richtig: 2499, regel: 4,
      tipp: "49 = 50 − 1 und 51 = 50 + 1", erklaerung: "(50 − 1)(50 + 1) = 50² − 1² = 2500 − 1 = 2499." },
    { typ: "auswahl", frage: "Schreibe als Quadrat: <span class=\"formel\">x² − 10x + 25</span>", optionen: ["(x − 5)²", "(x + 5)²", "(x − 5)(x + 5)", "(x − 25)²"], richtig: 0, regel: 3,
      erklaerung: "x² und 25 = 5² sind die Quadrate, das Mittelglied −10x = −2·x·5. Also 2. binomische Formel: (x − 5)²." },
    { typ: "eingabe", frage: "Klammere aus: <span class=\"formel\">6x + 9</span>", antworten: ["3(2x+3)", "3·(2x+3)", "3*(2x+3)"], ohneLeerzeichen: true, regel: 3,
      tipp: "Welche Zahl steckt in 6 und in 9?", erklaerung: "Gemeinsamer Faktor 3: 6x + 9 = 3 · 2x + 3 · 3 = 3(2x + 3)." }
  ],
  spickzettel: [
    { titel: "Zusammenfassen", punkte: ["Nur gleiche Variablen: 3a + 2a = 5a, aber 3a + 2b bleibt", "Koeffizienten verrechnen"] },
    { titel: "Ausmultiplizieren", punkte: ["Jedes Glied mit jedem: (a + b)(c + d) = ac + ad + bc + bd", "Danach zusammenfassen"] },
    { titel: "Binomische Formeln", punkte: ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "(a + b)(a − b) = a² − b²", "Mittelglied 2ab nicht vergessen!"] },
    { titel: "Rückwärts", punkte: ["Ausklammern: 6x + 9 = 3(2x + 3)", "x² + 6x + 9 = (x + 3)²", "x² − 25 = (x + 5)(x − 5)"] }
  ]
});
