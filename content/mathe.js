/* Mathematik – Tests */

addTest({
  id: "mathe-lineare-funktionen-1",
  fach: "mathe",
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
