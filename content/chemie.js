/* Chemie – Tests */

addTest({
  id: "chemie-stoffe-reaktionen-1",
  fach: "chemie",
  titel: "Aggregatzustände, Stofftrennung und chemische Reaktion",
  beschreibung: "Teilchenmodell, Übergänge, Trennverfahren und Merkmale einer Reaktion.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Übergänge zwischen den Aggregatzuständen",
      text: "fest → flüssig: <b>Schmelzen</b> · flüssig → fest: <b>Erstarren</b> · flüssig → gasförmig: <b>Verdampfen/Sieden</b> · gasförmig → flüssig: <b>Kondensieren</b> · fest → gasförmig: <b>Sublimieren</b> · gasförmig → fest: <b>Resublimieren</b>."
    },
    {
      titel: "Teilchenmodell",
      text: "<b>Fest:</b> Teilchen dicht und geordnet, schwingen nur. <b>Flüssig:</b> Teilchen dicht, aber frei beweglich. <b>Gasförmig:</b> Teilchen weit voneinander entfernt, bewegen sich schnell in alle Richtungen."
    },
    {
      titel: "Stoffgemische trennen",
      text: "Feststoff aus Flüssigkeit (z. B. Sand in Wasser): <b>Filtrieren</b> oder <b>Dekantieren</b>. Gelöster Feststoff (z. B. Salz in Wasser): <b>Eindampfen</b>. Zwei Flüssigkeiten mit verschiedenen Siedetemperaturen: <b>Destillieren</b>."
    },
    {
      titel: "Merkmale einer chemischen Reaktion",
      text: "1. Es entstehen <b>neue Stoffe mit neuen Eigenschaften</b>. 2. Es gibt einen <b>Energieumsatz</b>: <b>exotherm</b> = Energie wird abgegeben, <b>endotherm</b> = Energie wird aufgenommen. Ein Aggregatzustandswechsel ist <b>keine</b> chemische Reaktion."
    }
  ],
  fragen: [
    { typ: "eingabe", frage: "Wie heißt der Übergang von fest zu flüssig?", antworten: ["Schmelzen"], regel: 0,
      erklaerung: "fest → flüssig heißt <b>Schmelzen</b> (Eis schmilzt zu Wasser)." },
    { typ: "eingabe", frage: "Wie heißt der Übergang von gasförmig zu flüssig?", antworten: ["Kondensieren", "Kondensation"], regel: 0,
      erklaerung: "gasförmig → flüssig heißt <b>Kondensieren</b> (Wassertropfen am kalten Spiegel)." },
    { typ: "auswahl", frage: "Wie verhalten sich die Teilchen in einem <b>Gas</b>?", optionen: ["weit voneinander entfernt, schnelle Bewegung", "dicht gepackt und geordnet", "dicht, aber gegeneinander verschiebbar", "sie bewegen sich gar nicht"], richtig: 0, regel: 1,
      erklaerung: "Im Gas sind die Teilchen <b>weit voneinander entfernt</b> und bewegen sich <b>schnell</b>." },
    { typ: "zahl", frage: "Bei wie viel °C siedet reines Wasser (bei normalem Luftdruck)?", richtig: 100, regel: 0,
      erklaerung: "Wasser siedet bei <b>100 °C</b> und schmilzt bei 0 °C." },
    { typ: "eingabe", frage: "Mit welchem Trennverfahren holst du Sand aus Wasser?", antworten: ["Filtrieren", "Filtern", "Filtration", "Dekantieren"], regel: 2,
      erklaerung: "Sand löst sich nicht. Er bleibt im Filter hängen → <b>Filtrieren</b> (oder Dekantieren: Wasser vorsichtig abgießen)." },
    { typ: "auswahl", frage: "Wie gewinnst du Salz aus Salzwasser zurück?", optionen: ["Eindampfen", "Filtrieren", "Sieben", "Magnettrennung"], richtig: 0, regel: 2,
      erklaerung: "Das Salz ist gelöst und geht durch jeden Filter. Beim <b>Eindampfen</b> verdampft das Wasser, das Salz bleibt zurück." },
    { typ: "wahrfalsch", frage: "Das Schmelzen von Eis ist eine chemische Reaktion.", richtig: false, regel: 3,
      erklaerung: "Falsch! Es entsteht kein neuer Stoff, Eis und Wasser sind beide H₂O. Nur der Aggregatzustand ändert sich." },
    { typ: "auswahl", frage: "Woran erkennst du eine chemische Reaktion?", optionen: ["Es entstehen neue Stoffe mit neuen Eigenschaften.", "Ein Stoff wird zerkleinert.", "Ein Stoff ändert nur seinen Aggregatzustand.", "Ein Stoff löst sich in Wasser."], richtig: 0, regel: 3,
      erklaerung: "Merkmal Nr. 1: <b>neue Stoffe mit neuen Eigenschaften</b>, dazu ein Energieumsatz." },
    { typ: "auswahl", frage: "Eine Reaktion, bei der Energie (z. B. Wärme) <b>abgegeben</b> wird, heißt …", optionen: ["exotherm", "endotherm", "sublimiert", "kondensiert"], richtig: 0, regel: 3,
      erklaerung: "<b>exo</b> = hinaus → Energie geht hinaus → exotherm. Beispiel: Verbrennung." },
    { typ: "auswahl", frage: "Salzwasser ist …", optionen: ["ein Stoffgemisch (Lösung)", "ein Reinstoff", "ein Element", "ein Gas"], richtig: 0, regel: 2,
      erklaerung: "Salzwasser besteht aus zwei Stoffen (Salz und Wasser) → <b>Gemisch</b>, genauer eine Lösung." }
  ],
  spickzettel: [
    { titel: "Aggregatzustände", punkte: ["fest → flüssig: Schmelzen · flüssig → fest: Erstarren", "flüssig → gas: Verdampfen · gas → flüssig: Kondensieren", "fest → gas: Sublimieren · gas → fest: Resublimieren", "Wasser: Schmelztemp. 0 °C, Siedetemp. 100 °C"] },
    { titel: "Teilchenmodell", punkte: ["fest: dicht, geordnet, schwingen", "flüssig: dicht, beweglich", "gas: weit auseinander, schnell"] },
    { titel: "Trennverfahren", punkte: ["Filtrieren / Dekantieren: ungelöster Feststoff", "Eindampfen: gelöster Feststoff", "Destillieren: Flüssigkeiten mit versch. Siedetemperaturen"] },
    { titel: "Chemische Reaktion", punkte: ["neue Stoffe mit neuen Eigenschaften", "Energieumsatz: exotherm (gibt ab) / endotherm (nimmt auf)"] }
  ]
});
