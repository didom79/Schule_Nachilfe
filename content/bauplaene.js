/*
 * Baupläne für Schreibaufgaben (Deutsch): Schritte + Checkliste zum Abhaken.
 * Die App bewertet die Texte nicht, Yahya hakt selbst ab.
 * Alle Baupläne sind ergänzt (nicht aus dem Buch), passend zu den Kapiteln im Deutschbuch 8.
 */
window.BAUPLAENE = [
  {
    id: "bp-informationstext", fach: "deutsch", kapitel: "d-1", quelle: "ergaenzt",
    titel: "Einen Informationstext verfassen",
    ziel: "Leser sachlich und verständlich über ein Thema informieren, mit Infos aus mehreren Materialien.",
    schritte: [
      { titel: "Aufgabe verstehen", text: "Wer liest den Text (Adressat)? Wofür (z. B. Schülerzeitung, Website)? Worüber genau soll informiert werden?" },
      { titel: "Material auswerten", text: "Materialien lesen, wichtige Infos markieren, unwichtige weglassen. Infos nach Unterthemen ordnen." },
      { titel: "Gliedern", text: "<b>Einleitung:</b> Interesse wecken, Thema nennen. <b>Hauptteil:</b> Infos in sinnvoller Reihenfolge, ein Absatz pro Unterthema. <b>Schluss:</b> kurz zusammenfassen oder Ausblick." },
      { titel: "Schreiben", text: "Sachlich, im Präsens, eigene Worte. Keine eigene Meinung. Fachbegriffe kurz erklären. Absätze machen." },
      { titel: "Überschrift und Quellen", text: "Passende, informative Überschrift. Wenn verlangt: Materialien als Quelle angeben (z. B. „vgl. M2“)." }
    ],
    checkliste: [
      "Ich habe eine passende Überschrift.",
      "Die Einleitung nennt das Thema und macht neugierig.",
      "Jeder Absatz hat ein eigenes Unterthema.",
      "Ich schreibe sachlich, ohne meine Meinung.",
      "Ich habe die Infos in eigenen Worten wiedergegeben.",
      "Fachbegriffe sind erklärt.",
      "Ich habe im Präsens geschrieben.",
      "Der Schluss fasst zusammen oder gibt einen Ausblick.",
      "Rechtschreibung und Kommas geprüft."
    ]
  },
  {
    id: "bp-argumentation", fach: "deutsch", kapitel: "d-3", quelle: "ergaenzt",
    titel: "Materialgestützt argumentieren",
    ziel: "Zu einer Streitfrage Stellung nehmen und die eigene Meinung mit Argumenten aus den Materialien begründen.",
    schritte: [
      { titel: "Frage klären", text: "Wie lautet die Streitfrage genau? Wer ist der Adressat (z. B. Schulleitung, Klasse)? Welche Textform (Brief, Leserbrief, Artikel)?" },
      { titel: "Stoffsammlung", text: "Materialien auswerten: Pro- und Kontra-Argumente in einer Tabelle sammeln, mit Hinweis auf das Material (M1, M2 …)." },
      { titel: "Eigene Position festlegen", text: "Wofür bist du? Die stärksten Argumente auswählen und vom schwächsten zum stärksten ordnen." },
      { titel: "Argumente ausbauen", text: "Jedes Argument als <b>Argumentationskette</b>: <b>These</b> (Behauptung) → <b>Argument</b> (Begründung) → <b>Beleg/Beispiel</b> (aus dem Material). Verknüpfen mit „weil“, „denn“, „zum Beispiel“, „außerdem“." },
      { titel: "Gegenargument entkräften", text: "Mindestens ein Gegenargument nennen und widerlegen: „Zwar … , aber …“." },
      { titel: "Einleitung und Schluss", text: "<b>Einleitung:</b> Anlass und Streitfrage nennen. <b>Schluss:</b> Position noch einmal klar zusammenfassen, evtl. Vorschlag oder Appell." }
    ],
    checkliste: [
      "Die Einleitung nennt Anlass und Streitfrage.",
      "Meine Position ist klar erkennbar.",
      "Jedes Argument hat These, Begründung und Beleg/Beispiel.",
      "Ich nenne die Materialien (z. B. „laut M2“).",
      "Das stärkste Argument steht am Ende.",
      "Ich entkräfte mindestens ein Gegenargument.",
      "Die Sätze sind mit Konjunktionen verknüpft (weil, denn, deshalb, außerdem).",
      "Der Schluss fasst meine Position zusammen.",
      "Ich spreche den Adressaten passend an."
    ]
  },
  {
    id: "bp-schildern", fach: "deutsch", kapitel: "d-4", quelle: "ergaenzt",
    titel: "Eine Schilderung schreiben",
    ziel: "Einen Moment oder Ort so lebendig darstellen, dass der Leser die Stimmung miterlebt (keine Handlung erzählen!).",
    schritte: [
      { titel: "Moment wählen", text: "Einen kurzen Augenblick oder einen Ort wählen (z. B. Bahnhof im Berufsverkehr). Welche Stimmung soll rüberkommen: hektisch, ruhig, unheimlich …?" },
      { titel: "Sinneseindrücke sammeln", text: "Was siehst, hörst, riechst, schmeckst, fühlst du? Für jeden Sinn mehrere Eindrücke notieren." },
      { titel: "Sprache wählen", text: "Treffende Verben und Adjektive, <b>sprachliche Bilder</b> (Vergleiche „wie“, Metaphern, Personifikationen), Lautmalerei. Gefühle und Gedanken einbauen." },
      { titel: "Aufbauen", text: "Wie mit einer Kamera: z. B. vom Großen ins Kleine oder von außen nach innen. Präsens schafft Nähe." },
      { titel: "Überarbeiten", text: "Langweilige Wörter (sein, machen, gehen, schön) ersetzen. Satzanfänge abwechseln." }
    ],
    checkliste: [
      "Ich schildere einen kurzen Moment, keine lange Handlung.",
      "Alle fünf Sinne kommen vor.",
      "Ich verwende mindestens drei sprachliche Bilder (Vergleich, Metapher, Personifikation).",
      "Meine Verben und Adjektive sind treffend und abwechslungsreich.",
      "Gefühle und Gedanken sind eingebaut.",
      "Die Stimmung ist von Anfang bis Ende spürbar.",
      "Die Satzanfänge sind abwechslungsreich.",
      "Ich bleibe in einer Zeitform (meist Präsens)."
    ]
  },
  {
    id: "bp-charakterisierung", fach: "deutsch", kapitel: "d-6", quelle: "ergaenzt",
    titel: "Eine literarische Figur charakterisieren",
    ziel: "Eine Figur (z. B. Abel Hradscheck in „Unterm Birnbaum“) mit Textbelegen beschreiben und deuten.",
    schritte: [
      { titel: "Einleitung", text: "Titel, Autor, Textsorte, Erscheinungsjahr, kurz: Um wen geht es und welche Rolle hat die Figur?" },
      { titel: "Äußere Merkmale", text: "Name, Alter, Beruf, Aussehen, Lebensumstände, soziale Stellung." },
      { titel: "Verhalten und Sprache", text: "Wie handelt die Figur? Wie spricht sie (Wortwahl, Dialekt, Tonfall)? Wie geht sie mit anderen um?" },
      { titel: "Innere Merkmale", text: "Charaktereigenschaften, Gefühle, Gedanken, Ziele und Motive. Was verändert sich im Verlauf?" },
      { titel: "Belegen", text: "Jede Behauptung mit Textstelle belegen: Zitat mit Seite/Zeile, z. B. (S. 12, Z. 4) oder indirekt (vgl. S. 12)." },
      { titel: "Schluss", text: "Gesamteindruck der Figur und eigene Bewertung (begründet)." }
    ],
    checkliste: [
      "Die Einleitung nennt Titel, Autor, Textsorte und die Figur.",
      "Äußere Merkmale sind beschrieben.",
      "Verhalten und Sprache sind beschrieben.",
      "Innere Merkmale (Eigenschaften, Gefühle, Motive) sind gedeutet.",
      "Jede Aussage ist mit einer Textstelle belegt.",
      "Zitate stehen in Anführungszeichen mit Seiten-/Zeilenangabe.",
      "Ich schreibe im Präsens.",
      "Der Schluss enthält einen Gesamteindruck und meine Bewertung."
    ]
  },
  {
    id: "bp-inhaltsangabe", fach: "deutsch", kapitel: "d-7", quelle: "ergaenzt",
    titel: "Eine erweiterte Inhaltsangabe schreiben",
    ziel: "Den Inhalt einer Kurzgeschichte knapp und sachlich wiedergeben und anschließend deuten.",
    schritte: [
      { titel: "Einleitungssatz", text: "<b>TATTE</b>: Titel, Autor, Textsorte, Thema, Erscheinungsjahr. Beispiel: „In der Kurzgeschichte ‚…‘ von … aus dem Jahr … geht es um …“" },
      { titel: "Hauptteil: Inhalt", text: "Die wichtigsten Handlungsschritte in der richtigen Reihenfolge, knapp und sachlich. Was passiert, warum, mit welchen Folgen? Den Wendepunkt nennen." },
      { titel: "Regeln einhalten", text: "<b>Präsens</b> (Vorzeitiges im Perfekt), <b>keine wörtliche Rede</b> (stattdessen indirekte Rede im Konjunktiv I oder umschreiben), keine Zitate, keine Spannung, eigene Worte." },
      { titel: "Erweiterung: Deutung", text: "Je nach Aufgabe: Merkmale der Kurzgeschichte zeigen (offener Anfang/Ende, Alltagssituation, Wendepunkt), Verhalten einer Figur deuten oder Aussage des Textes erklären, mit Textbelegen." },
      { titel: "Schluss", text: "Ergebnis zusammenfassen, evtl. eigene begründete Meinung." }
    ],
    checkliste: [
      "Der Einleitungssatz enthält Titel, Autor, Textsorte, Thema (und Jahr).",
      "Ich gebe nur das Wichtigste in der richtigen Reihenfolge wieder.",
      "Ich schreibe im Präsens.",
      "Keine wörtliche Rede: indirekte Rede oder umschrieben.",
      "Ich schreibe sachlich, ohne Spannung und ohne Wertung im Inhaltsteil.",
      "Der Wendepunkt ist genannt.",
      "Die Deutung ist mit Textstellen belegt.",
      "Ich habe eigene Worte benutzt, nicht abgeschrieben."
    ]
  },
  {
    id: "bp-gedichtanalyse", fach: "deutsch", kapitel: "d-8", quelle: "ergaenzt",
    titel: "Ein Gedicht analysieren und interpretieren",
    ziel: "Inhalt, Form und Sprache eines Gedichts untersuchen und erklären, wie sie zusammen wirken.",
    schritte: [
      { titel: "Einleitung", text: "Titel, Autor, Erscheinungsjahr, Thema. Erste Deutungshypothese: Worum geht es eigentlich?" },
      { titel: "Inhalt", text: "Strophe für Strophe kurz zusammenfassen. Wer spricht (lyrisches Ich/Sprecher)? In welcher Situation?" },
      { titel: "Form", text: "Anzahl Strophen und Verse, Reimschema (Paarreim aabb, Kreuzreim abab, umarmender Reim abba), evtl. Metrum. Wirkung der Form?" },
      { titel: "Sprache", text: "Sprachliche Mittel mit Fachbegriff, Beispiel (Vers) und <b>Wirkung</b>: Metapher, Vergleich, Personifikation, Wiederholung, Anapher, Aufzählung, Lautmalerei …" },
      { titel: "Deutung", text: "Wie hängen Inhalt, Form und Sprache zusammen? Bestätigt sich die Deutungshypothese?" },
      { titel: "Schluss", text: "Ergebnis zusammenfassen, eigene Meinung zum Gedicht begründen." }
    ],
    checkliste: [
      "Die Einleitung enthält Titel, Autor, Jahr, Thema und eine Deutungshypothese.",
      "Der Inhalt ist knapp zusammengefasst.",
      "Ich habe Sprecher/lyrisches Ich und Situation benannt.",
      "Strophen, Verse und Reimschema sind beschrieben.",
      "Mindestens drei sprachliche Mittel mit Beispiel (Vers) und Wirkung.",
      "Ich belege mit Versangaben, z. B. (V. 3).",
      "Die Deutung verbindet Inhalt, Form und Sprache.",
      "Ich schreibe im Präsens."
    ]
  }
];
