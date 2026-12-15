/*
 * Kapitel der Schulbücher (aus den Inhaltsverzeichnissen, Stand Dezember 2026).
 * - abschnitte: Unterkapitel wie im Buch
 * - stichwoerter: zusätzliche Begriffe, an denen die Checklisten-Erkennung das Kapitel wiedererkennt
 * Tests verweisen mit  kapitel: "<id>"  auf ein Kapitel.
 * aktuell: geschätztes Kapitel, das gerade im Unterricht dran ist (in der App änderbar).
 */
window.KAPITEL = {
  mathe: {
    aktuell: "m-3", // geschätzt (Mitte Dezember), Yahya kann es in der App ändern
    buch: "Lambacher Schweizer 8, G9 NRW (Klett)",
    kapitel: [
      { id: "m-1", nr: "I", titel: "Wahrscheinlichkeiten", seite: 4,
        abschnitte: ["Wahrscheinlichkeit", "Laplace-Wahrscheinlichkeit – Summenregel", "Baumdiagramm und Pfadregel", "Der richtige Blick auf das Baumdiagramm"],
        stichwoerter: ["Zufallsexperiment", "Ergebnis", "Ereignis", "relative Häufigkeit", "Gegenereignis", "mehrstufig", "Pfadregel", "Summenregel", "Laplace", "Baumdiagramm", "Wahrscheinlichkeit"] },
      { id: "m-2", nr: "II", titel: "Lineare Funktionen", seite: 36,
        abschnitte: ["Funktionen", "Funktionen mit der Gleichung y = m·x", "Lineare Funktionen", "Funktionsgleichungen bestimmen", "Nullstellen und Schnittpunkte"],
        stichwoerter: ["Funktion", "Steigung", "Steigungsdreieck", "y-Achsenabschnitt", "proportional", "Funktionsgleichung", "Nullstelle", "Schnittpunkt", "Gerade", "Wertetabelle", "Graph", "lineare Funktion"] },
      { id: "m-3", nr: "III", titel: "Terme mit mehreren Variablen", seite: 74,
        abschnitte: ["Wiederholung: Terme mit einer Variablen", "Terme mit mehreren Variablen", "Multiplizieren von Summen", "Binomische Formeln"],
        stichwoerter: ["Term", "Variable", "zusammenfassen", "ausmultiplizieren", "ausklammern", "Distributivgesetz", "binomische Formel", "Faktorisieren", "Klammer auflösen"] },
      { id: "m-4", nr: "IV", titel: "Flächen", seite: 106,
        abschnitte: ["Flächeninhalte von Parallelogrammen", "Flächeninhalte von Dreiecken", "Flächeninhalte zusammengesetzter Figuren"],
        stichwoerter: ["Flächeninhalt", "Parallelogramm", "Dreieck", "Trapez", "Grundseite", "Höhe", "zusammengesetzte Figur", "Umfang"] },
      { id: "m-5", nr: "V", titel: "Lineare Gleichungssysteme", seite: 132,
        abschnitte: ["Lineare Gleichungen mit zwei Variablen", "Lineare Gleichungssysteme", "Gleichsetzungs- und Einsetzungsverfahren", "Das Additionsverfahren", "Probleme mit Gleichungssystemen lösen"],
        stichwoerter: ["Gleichungssystem", "Gleichsetzungsverfahren", "Einsetzungsverfahren", "Additionsverfahren", "Lösungsmenge", "zwei Variablen", "grafisch lösen"] },
      { id: "m-6", nr: "VI", titel: "Kreise und Dreiecke", seite: 168,
        abschnitte: ["Der Satz des Thales", "Mittelsenkrechte und Umkreis", "Winkelhalbierende und Inkreis", "Schwerpunkt eines Dreiecks"],
        stichwoerter: ["Thales", "Thaleskreis", "Mittelsenkrechte", "Umkreis", "Winkelhalbierende", "Inkreis", "Schwerpunkt", "Seitenhalbierende", "Zirkel", "konstruieren"] }
    ]
  },

  englisch: {
    aktuell: "e-2",
    buch: "English G Access 4, G9 (Cornelsen)",
    kapitel: [
      { id: "e-0", nr: "Arrival", titel: "Arrival USA", seite: 8,
        abschnitte: ["Key facts USA", "Differences between America and Germany"],
        stichwoerter: ["Arrival", "USA", "key facts", "differences"] },
      { id: "e-1", nr: "Unit 1", titel: "New York", seite: 12,
        abschnitte: ["Neighbourhoods, Multicultural NYC, Immigration", "Sights of NYC", "Talking about likes, dislikes, interests and skills", "Describing people and places"],
        stichwoerter: ["New York", "gerund", "infinitive", "Gerundium", "Infinitiv", "adverbial clause", "American English", "British English", "summary", "Washington Square", "Highline", "immigration", "neighbourhood"] },
      { id: "e-2", nr: "Unit 2", titel: "New Orleans", seite: 38,
        abschnitte: ["Music, Thanksgiving, Hurricane Katrina", "Cajun food", "History: Slavery and civil rights", "Making suggestions"],
        stichwoerter: ["New Orleans", "conditional", "if-clause", "if clause", "if-Satz", "Bedingungssatz", "conditional 1", "conditional 2", "conditional 3", "adverbs of degree", "food and cooking", "Katrina", "civil rights", "skimming", "Little Rock"] },
      { id: "e-3", nr: "Unit 3", titel: "California", seite: 64,
        abschnitte: ["National parks and environmental issues", "Volunteering", "Entertainment, film, TV", "History: American expansion in California", "Talking about arrangements"],
        stichwoerter: ["California", "will-future", "going to", "future", "Zukunft", "present progressive for the future", "relative clause", "Relativsatz", "defining", "non-defining", "synonyms", "antonyms", "report", "Gold Rush"] },
      { id: "e-4", nr: "Unit 4", titel: "South Dakota", seite: 88,
        abschnitte: ["School life, school system", "First love, smalltown life", "Native Americans", "Reporting a conversation"],
        stichwoerter: ["South Dakota", "indirect speech", "reported speech", "indirekte Rede", "state verbs", "activity verbs", "definite article", "simple past", "past progressive", "present perfect", "suffix", "-ful", "-less", "Lakota", "Mount Rushmore"] }
    ]
  },

  deutsch: {
    aktuell: "d-13",
    buch: "Deutschbuch 8, Gymnasium G9 NRW (Cornelsen)",
    kapitel: [
      { id: "d-1", nr: "1", titel: "Sind das alles Helden? – Informieren und referieren", seite: 13,
        abschnitte: ["Referate, Protokolle und Informationstexte verfassen", "Lesestrategien anwenden", "Fit in … Einen Informationstext verfassen"],
        stichwoerter: ["Informationstext", "Referat", "Protokoll", "mitschreiben", "recherchieren", "Zivilcourage", "Helden", "Lesestrategie"] },
      { id: "d-2", nr: "2", titel: "Rund um Berufe – Adressatengerecht beschreiben und erklären", seite: 41,
        abschnitte: ["Berufsbilder – Beschreiben und erklären", "Der Ton macht die Musik – Mündlich angemessen kommunizieren", "Projekt – Von der Bewerbung zur Praktikumsmappe"],
        stichwoerter: ["Beruf", "Vorgangsbeschreibung", "Arbeitsablauf", "beschreiben", "Bewerbung", "Lebenslauf", "Tagesbericht", "Praktikum", "nonverbal", "aktiv zuhören"] },
      { id: "d-3", nr: "3", titel: "Immer online, immer erreichbar? – Diskutieren und argumentieren", seite: 61,
        abschnitte: ["Argumentieren und überzeugen", "Materialgestützt argumentieren", "Fit in … Materialgestützt argumentieren"],
        stichwoerter: ["argumentieren", "Argument", "Gegenargument", "These", "Beleg", "Beispiel", "Debatte", "Argumentationskette", "materialgestützt", "Stoffsammlung", "Erörterung", "Smartphone"] },
      { id: "d-4", nr: "4", titel: "Im Trubel – Schildern", seite: 83,
        abschnitte: ["Mittendrin – Anschaulich schildern", "Schilderungen in literarischen Texten", "Fit in … Stimmungen schildern"],
        stichwoerter: ["schildern", "Schilderung", "Atmosphäre", "Stimmung", "bildhafte Sprache", "sprachliche Bilder", "Sinneseindrücke", "Metapher", "Vergleich"] },
      { id: "d-5", nr: "5", titel: "„Ich bin dann mal weg …“ – Texte und Medien lesen, hören, verstehen", seite: 97,
        abschnitte: ["Texte lesen und verstehen (Sachtext, Infografik, Diagramm, Erzähltext, Gedicht)", "Reisen im Kopf – Hörtexte verstehen", "Fit in … Aufgabenformate in Tests"],
        stichwoerter: ["Sachtext", "Infografik", "Diagramm", "Textsorte", "Hörtext", "Robinson", "Graphic Novel", "kontinuierlich", "diskontinuierlich"] },
      { id: "d-6", nr: "6", titel: "„Unterm Birnbaum“ – Eine Novelle lesen und verstehen", seite: 119,
        abschnitte: ["Erzähler, Figuren und Handlung untersuchen", "Eine Erzählung um- und ausgestalten", "Fit in … Gestaltend schreiben"],
        stichwoerter: ["Novelle", "Birnbaum", "Fontane", "Erzähler", "Figur", "charakterisieren", "Charakterisierung", "innerer Monolog", "Dialog", "Dialekt", "Andeutung", "Novellenmerkmale"] },
      { id: "d-7", nr: "7", titel: "Wendepunkte – Kurzgeschichten lesen und verstehen", seite: 143,
        abschnitte: ["Kurzgeschichten erschließen", "Inhalte zusammenfassen und deuten", "Fit in … Eine erweiterte Inhaltsangabe schreiben"],
        stichwoerter: ["Kurzgeschichte", "Wendepunkt", "Inhaltsangabe", "erweiterte Inhaltsangabe", "offener Anfang", "offenes Ende", "Redewiedergabe", "Deutung", "Merkmale"] },
      { id: "d-8", nr: "8", titel: "Sehnsuchtsort Stadt?! – Songs und Gedichte untersuchen und gestalten", seite: 169,
        abschnitte: ["Gedichte verstehen", "Lyrikwerkstatt – Spielen, schreiben und gestalten", "Fit in … Ein Gedicht analysieren und interpretieren"],
        stichwoerter: ["Gedicht", "lyrisches Ich", "Sprecher", "Strophe", "Vers", "Reim", "Reimschema", "Metrum", "Metapher", "Personifikation", "Gedichtanalyse", "Parallelgedicht", "Song"] },
      { id: "d-9", nr: "9", titel: "„Das Herz eines Boxers“ – Ein modernes Drama untersuchen", seite: 191,
        abschnitte: ["Szenen analysieren, vortragen und spielen", "Eine Szene analysieren und interpretieren", "Fit in … Eine Dramenszene analysieren"],
        stichwoerter: ["Drama", "Szene", "Dramenszene", "Boxer", "Exposition", "Regieanweisung", "Figurenkonstellation", "Dialog", "zitieren"] },
      { id: "d-10", nr: "10", titel: "Immer auf dem Laufenden – Print- und Online-Texte untersuchen", seite: 215,
        abschnitte: ["Journalistische Textsorten kennen lernen", "Projekt: Einen Klassenblog gestalten", "Fit in … Einen Online-Sachtext untersuchen"],
        stichwoerter: ["Zeitung", "Bericht", "Reportage", "Kommentar", "Glosse", "Ressort", "journalistisch", "Nachricht", "Blog", "Online-Zeitung"] },
      { id: "d-11", nr: "11", titel: "„Tschick“ – Roman und Film vergleichen", seite: 241,
        abschnitte: ["Einen Roman untersuchen", "Filmsprache verstehen", "Fit in … Eine Filmszene analysieren"],
        stichwoerter: ["Tschick", "Roman", "Film", "Filmszene", "Kameraeinstellung", "Kameraperspektive", "Schnitt", "Montage", "Mise en Scène", "Drehbuch"] },
      { id: "d-12", nr: "12", titel: "Wörtern auf der Spur – Über Sprachgebrauch nachdenken", seite: 265,
        abschnitte: ["Die Bedeutung von Wörtern klären", "Sprachvarietäten und Sprachgebrauch untersuchen", "Projekt – Bedrohte Wörter"],
        stichwoerter: ["Denotation", "Konnotation", "Euphemismus", "Hochwertwort", "Jugendsprache", "Dialekt", "Standardsprache", "Netzjargon", "Mehrsprachigkeit", "Sprachvarietät"] },
      { id: "d-13", nr: "13", titel: "Grammatiktraining – Konjunktiv und Sätze", seite: 281,
        abschnitte: ["Konjunktiv und Modalverben", "Satzglieder wiederholen, Formen von Nebensätzen unterscheiden", "Fit in … Einen Text überarbeiten"],
        stichwoerter: ["Konjunktiv", "Konjunktiv I", "Konjunktiv II", "indirekte Rede", "würde-Ersatzform", "Modalverb", "Satzglied", "Subjekt", "Prädikat", "Objekt", "adverbiale Bestimmung", "Attribut", "Nebensatz", "Adverbialsatz", "Relativsatz", "Subjektsatz", "Objektsatz", "das oder dass", "Partizipialgruppe", "Infinitivgruppe"] },
      { id: "d-14", nr: "14", titel: "Rechtschreibung – Fehler vermeiden, Regeln sicher anwenden", seite: 313,
        abschnitte: ["Richtig schreiben (Strategien, Groß- und Kleinschreibung, Fremdwörter, Getrennt- und Zusammenschreibung)", "Zeichen setzen (Komma)", "Fit in … Rechtschreibung"],
        stichwoerter: ["Rechtschreibung", "Großschreibung", "Kleinschreibung", "Nominalisierung", "Fremdwörter", "Getrenntschreibung", "Zusammenschreibung", "Komma", "Zeichensetzung", "Apposition", "Gedankenstrich", "Satzreihe", "Satzgefüge"] }
    ]
  }
};
