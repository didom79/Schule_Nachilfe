/* Biologie – Tests */

addTest({
  id: "bio-oekosystem-fotosynthese-1",
  fach: "biologie",
  titel: "Ökosystem und Fotosynthese",
  beschreibung: "Produzenten, Konsumenten, Destruenten und wie Pflanzen Energie gewinnen.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Fotosynthese",
      text: "Grüne Pflanzen bauen mit Hilfe von <b>Lichtenergie</b> aus <b>Kohlenstoffdioxid</b> und <b>Wasser</b> den Zucker <b>Glucose</b> auf. Dabei entsteht <b>Sauerstoff</b>. Das passiert in den <b>Chloroplasten</b> (mit dem grünen Farbstoff Chlorophyll).",
      beispiele: ["Kohlenstoffdioxid + Wasser → (Licht) → Glucose + Sauerstoff"]
    },
    {
      titel: "Rollen im Ökosystem",
      text: "<b>Produzenten</b> (grüne Pflanzen) stellen Nährstoffe her. <b>Konsumenten</b> fressen Pflanzen oder Tiere (1. Ordnung = Pflanzenfresser, 2. Ordnung = frisst Pflanzenfresser …). <b>Destruenten</b> (Bakterien, Pilze) zersetzen tote Reste zu Mineralstoffen."
    },
    {
      titel: "Biotische und abiotische Faktoren",
      text: "<b>Abiotisch</b> = unbelebte Umwelt: Licht, Temperatur, Wasser, Boden, Wind. <b>Biotisch</b> = Einflüsse durch Lebewesen: Fressfeinde, Konkurrenz, Parasiten."
    },
    {
      titel: "Stockwerke des Waldes",
      text: "Von unten nach oben: (Wurzelschicht), <b>Moosschicht</b>, <b>Krautschicht</b>, <b>Strauchschicht</b>, <b>Baumschicht</b>."
    }
  ],
  fragen: [
    { typ: "auswahl", frage: "Welche Ausgangsstoffe braucht die Fotosynthese?", optionen: ["Kohlenstoffdioxid und Wasser", "Sauerstoff und Glucose", "Stickstoff und Wasser", "Sauerstoff und Wasser"], richtig: 0, regel: 0,
      erklaerung: "Die Pflanze nimmt <b>Kohlenstoffdioxid</b> aus der Luft und <b>Wasser</b> über die Wurzeln auf." },
    { typ: "auswahl", frage: "Was entsteht bei der Fotosynthese?", optionen: ["Glucose und Sauerstoff", "Kohlenstoffdioxid und Wasser", "Eiweiß und Stickstoff", "Nur Wasser"], richtig: 0, regel: 0,
      erklaerung: "Produkte sind <b>Glucose</b> (Zucker) und <b>Sauerstoff</b>." },
    { typ: "eingabe", frage: "In welchen Zellbestandteilen findet die Fotosynthese statt?", antworten: ["Chloroplasten", "in den Chloroplasten", "Chloroplast", "im Chloroplasten", "Blattgrünkörner", "Blattgrünkörnern", "in den Blattgrünkörnern"], regel: 0,
      erklaerung: "In den <b>Chloroplasten</b> (Blattgrünkörnern). Sie enthalten Chlorophyll." },
    { typ: "wahrfalsch", frage: "Grüne Pflanzen sind im Ökosystem die Produzenten.", richtig: true, regel: 1,
      erklaerung: "Richtig! Sie stellen mit Fotosynthese Nährstoffe her, von denen alle anderen leben." },
    { typ: "auswahl", frage: "Welche Lebewesen sind Destruenten?", optionen: ["Bakterien und Pilze", "Rehe und Hasen", "Füchse und Eulen", "Buchen und Eichen"], richtig: 0, regel: 1,
      erklaerung: "<b>Bakterien und Pilze</b> zersetzen tote Pflanzen und Tiere zu Mineralstoffen." },
    { typ: "wahrfalsch", frage: "Ein Reh ist ein Konsument 1. Ordnung.", richtig: true, regel: 1,
      erklaerung: "Richtig! Das Reh frisst Pflanzen, ist also Pflanzenfresser = Konsument 1. Ordnung." },
    { typ: "auswahl", frage: "Welcher Faktor ist <b>abiotisch</b>?", optionen: ["Temperatur", "Fressfeinde", "Parasiten", "Konkurrenz um Nahrung"], richtig: 0, regel: 2,
      erklaerung: "Die <b>Temperatur</b> gehört zur unbelebten Umwelt. Die anderen kommen von Lebewesen (biotisch)." },
    { typ: "auswahl", frage: "Welche oberirdische Schicht des Waldes liegt ganz unten?", optionen: ["Moosschicht", "Krautschicht", "Strauchschicht", "Baumschicht"], richtig: 0, regel: 3,
      erklaerung: "Von unten: <b>Moosschicht</b> → Krautschicht → Strauchschicht → Baumschicht." },
    { typ: "auswahl", frage: "In der Nahrungskette Gras → Heuschrecke → Frosch → Storch ist der Frosch …", optionen: ["Konsument 2. Ordnung", "Produzent", "Konsument 1. Ordnung", "Destruent"], richtig: 0, regel: 1,
      erklaerung: "Der Frosch frisst einen Pflanzenfresser (die Heuschrecke) → <b>Konsument 2. Ordnung</b>." }
  ],
  spickzettel: [
    { titel: "Fotosynthese", punkte: ["Kohlenstoffdioxid + Wasser → (Licht) → Glucose + Sauerstoff", "Ort: Chloroplasten (Chlorophyll)"] },
    { titel: "Rollen", punkte: ["Produzenten: grüne Pflanzen", "Konsumenten: 1. Ordnung frisst Pflanzen, 2. Ordnung frisst Pflanzenfresser", "Destruenten: Bakterien, Pilze"] },
    { titel: "Umweltfaktoren", punkte: ["abiotisch: Licht, Temperatur, Wasser, Boden, Wind", "biotisch: Fressfeinde, Konkurrenz, Parasiten"] },
    { titel: "Stockwerke", punkte: ["(Wurzel) – Moos – Kraut – Strauch – Baum"] }
  ]
});
