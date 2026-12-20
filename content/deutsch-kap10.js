/* Deutsch Kapitel 10 „Immer auf dem Laufenden“: Training und Probe-Klassenarbeit 2 (Driss' Wunsch, 20.12.2026).
 * Training gezielt zu Yahyas Fehlern aus Probearbeit 1. Texte (Repair-Café, Klassenchat, Bücherbus) sind selbst geschrieben, nicht aus dem Buch.
 * Muss NACH content/bauplaene.js geladen werden (hängt Baupläne an).
 */

addTest({
  id: "deutsch-zeitung-training",
  fach: "deutsch",
  kapitel: "d-10",
  art: "uebung",
  titel: "Training: Zitieren, Appell, Merkmale, Zusammenfassung",
  beschreibung: "Gezielt zu den Fehlern aus der ersten Probearbeit (20.12.).",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Richtig zitieren",
      text: "<b>1. Behauptung</b> in eigenen Worten → <b>2. Zitat</b> in „…“ → <b>3. Zeile</b> (Z. 4) → <b>4. Wirkung</b>. Nur Zeilen angeben bringt fast keine Punkte.",
      beispiele: [
        "Die Reportage beginnt mit einem szenischen Einstieg: „Ein leises Surren erfüllt den Raum.“ (Z. 1) Dadurch ist der Leser sofort mitten im Geschehen."
      ]
    },
    {
      titel: "Appell oder Argument",
      text: "<b>Appell</b> = Aufforderung an die Leser (Befehlsform, „Lasst uns …“, oft „!“). <b>Argument</b> = Begründung für die Meinung."
    },
    {
      titel: "Merkmale der Reportage",
      text: "Szenischer Einstieg, Präsens (Live-Gefühl), Sinneseindrücke, ausdrucksstarke Verben, Zitate von Personen, aber auch sachliche Infos (W-Fragen)."
    },
    {
      titel: "Zusammenfassung",
      text: "Präsens, eigene Worte, keine wörtliche Rede (indirekte Rede: „…, man wolle zeigen, …“), keine eigene Meinung, Satzverknüpfungen."
    },
    {
      titel: "Rechtschreibung",
      text: "das/dass: Ersatzprobe mit „welches“. Nomen und Namen groß (Winter, Euro, Lena Brandt). Deutsche Anführungszeichen „…“."
    }
  ],
  fragen: [
    {
      typ: "auswahl",
      frage: "Welche Antwort bringt volle Punkte bei „Nenne ein Argument des Autors“?",
      optionen: [
        "Zeile 3 bis 4",
        "Der Autor sagt, dass Handys ablenken.",
        "Der Autor führt an, dass Handys ablenken, schon wenn sie auf dem Tisch liegen: „bereits ein Handy auf dem Tisch“ (Z. 5)."
      ],
      richtig: 2,
      regel: 0,
      erklaerung: "Inhalt in eigenen Worten + Zitat + Zeile. Nur Zeilen = fast 0 Punkte, nur Inhalt ohne Beleg = halbe Punkte."
    },
    {
      typ: "auswahl",
      frage: "Wie gibt man Zeilen richtig an?",
      optionen: [
        "(Z. 7)",
        "(Seite 7)",
        "Zeile7:"
      ],
      richtig: 0,
      regel: 0,
      erklaerung: "Kurz und in Klammern nach dem Zitat: „…“ (Z. 7), bei mehreren Zeilen (Z. 7–9)."
    },
    {
      typ: "auswahl",
      frage: "Welche Anführungszeichen benutzt man im Deutschen?",
      optionen: [
        "„unten … oben“",
        "´´ … ´´",
        "<< … >>"
      ],
      richtig: 0,
      regel: 0,
      erklaerung: "Deutsch: „…“ (unten beginnen, oben enden)."
    },
    {
      typ: "auswahl",
      frage: "„Also, liebe Schulen, zieht die Regel konsequent durch!“",
      optionen: [
        "Appell",
        "Argument"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "Befehlsform „zieht … durch!“ an die Leser gerichtet = Appell."
    },
    {
      typ: "auswahl",
      frage: "„Das Handy lenkt ab, auch wenn es ausgeschaltet ist.“",
      optionen: [
        "Appell",
        "Argument"
      ],
      richtig: 1,
      regel: 1,
      erklaerung: "Das ist eine Begründung für die Meinung = Argument."
    },
    {
      typ: "auswahl",
      frage: "„Gebt dem Unterricht eine Chance!“",
      optionen: [
        "Appell",
        "Argument"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "Aufforderung mit Ausrufezeichen = Appell."
    },
    {
      typ: "auswahl",
      frage: "„45 Minuten ohne Bildschirm haben noch niemandem geschadet.“",
      optionen: [
        "Appell",
        "Argument"
      ],
      richtig: 1,
      regel: 1,
      erklaerung: "Begründung, keine Aufforderung = Argument. Genau das war in Probearbeit 1 falsch."
    },
    {
      typ: "auswahl",
      frage: "„Lasst uns gemeinsam weniger wegwerfen!“",
      optionen: [
        "Appell",
        "Argument"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "„Lasst uns …!“ fordert die Leser auf = Appell."
    },
    {
      typ: "auswahl",
      frage: "„Reparieren spart Geld und schont die Umwelt.“",
      optionen: [
        "Appell",
        "Argument"
      ],
      richtig: 1,
      regel: 1,
      erklaerung: "Begründung = Argument."
    },
    {
      typ: "auswahl",
      frage: "„Ein leises Surren erfüllt den Raum.“ (erster Satz)",
      optionen: [
        "szenischer Einstieg",
        "Appell",
        "W-Fragen"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "Der Text beginnt mitten in einer Szene."
    },
    {
      typ: "auswahl",
      frage: "„Es riecht nach Lötzinn und frischem Kuchen.“",
      optionen: [
        "Sinneseindruck",
        "Zitat",
        "Appell"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "Riechen ist ein Sinneseindruck, das macht die Reportage anschaulich."
    },
    {
      typ: "auswahl",
      frage: "„Wir wollen zeigen, dass man Dinge nicht sofort wegwerfen muss“, erklärt Petra Lang.",
      optionen: [
        "Zitat einer Person",
        "Übertreibung",
        "Gegenargument"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "Wörtliche Aussage einer Person = Zitat, macht den Text glaubwürdig."
    },
    {
      typ: "auswahl",
      frage: "„beugt sich“, „schraubt“, „flüstert“",
      optionen: [
        "Präsens",
        "Präteritum",
        "Futur"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "Präsens erzeugt ein Live-Gefühl."
    },
    {
      typ: "auswahl",
      frage: "„Eine Nähmaschine rattert, irgendwo quietscht eine Fahrradkette.“",
      optionen: [
        "ausdrucksstarke Verben",
        "sachliche Information",
        "Appell"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "„rattert“, „quietscht“ sind ausdrucksstarke Verben (und Geräusche)."
    },
    {
      typ: "auswahl",
      frage: "„Jeden ersten Samstag im Monat öffnet im Gemeindehaus das Repair-Café.“",
      optionen: [
        "sachliche Information (W-Fragen)",
        "Sinneseindruck",
        "Ironie"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "Wann? Wo? Was? Eine Reportage enthält auch sachliche Informationen."
    },
    {
      typ: "auswahl",
      frage: "Wie schreibt man den Satz in der Zusammenfassung? Petra Lang sagt: „Wir wollen zeigen, dass man Dinge nicht wegwerfen muss.“",
      optionen: [
        "Petra Lang sagt: „Wir wollen zeigen …“",
        "Die Organisatorin erklärt, man wolle zeigen, dass man Dinge nicht wegwerfen müsse.",
        "Petra Lang wollte zeigen, das man Dinge nicht wegwerfen musste."
      ],
      richtig: 1,
      regel: 3,
      erklaerung: "Indirekte Rede mit Konjunktiv I (wolle, müsse), Präsens-Rahmen, keine Anführungszeichen."
    },
    {
      typ: "auswahl",
      frage: "Welche Zeitform gehört in die Zusammenfassung?",
      optionen: [
        "Präsens",
        "Präteritum",
        "Plusquamperfekt"
      ],
      richtig: 0,
      regel: 3,
      erklaerung: "Präsens; was vorher passiert ist, im Perfekt."
    },
    {
      typ: "auswahl",
      frage: "Welcher Satz gehört NICHT in eine Zusammenfassung?",
      optionen: [
        "Anschließend erfährt man, dass Ersatzteile oft fehlen.",
        "Es riecht nach Lötzinn und frischem Kuchen, was ich sehr schön finde.",
        "Zum Schluss wünscht sich die Organisatorin mehr junge Helfer."
      ],
      richtig: 1,
      regel: 3,
      erklaerung: "Eigene Meinung und unwichtige Details haben in der Zusammenfassung nichts zu suchen."
    },
    {
      typ: "auswahl",
      frage: "Er findet, ___ das Handyverbot gut ist.",
      optionen: [
        "das",
        "dass"
      ],
      richtig: 1,
      regel: 4,
      erklaerung: "„welches das Handyverbot gut ist“ geht nicht → dass."
    },
    {
      typ: "auswahl",
      frage: "Das Café, ___ einmal im Monat öffnet, ist beliebt.",
      optionen: [
        "das",
        "dass"
      ],
      richtig: 0,
      regel: 4,
      erklaerung: "„Das Café, welches …“ → das."
    },
    {
      typ: "auswahl",
      frage: "Richtig geschrieben?",
      optionen: [
        "im winter fällt die heizung aus",
        "im Winter fällt die Heizung aus"
      ],
      richtig: 1,
      regel: 4,
      erklaerung: "Nomen schreibt man groß: Winter, Heizung."
    },
    {
      typ: "auswahl",
      frage: "Richtig geschrieben?",
      optionen: [
        "von Lena Brandt",
        "von lena brandt"
      ],
      richtig: 0,
      regel: 4,
      erklaerung: "Namen schreibt man groß."
    },
    {
      typ: "auswahl",
      frage: "Richtig geschrieben?",
      optionen: [
        "Ein neuer Bus würde 400 000 Euro kosten.",
        "Ein neuer Bus würde 400 000 euro kosten."
      ],
      richtig: 0,
      regel: 4,
      erklaerung: "Euro ist ein Nomen → groß."
    }
  ],
  spickzettel: [
    {
      titel: "Zauberformel",
      punkte: [
        "Behauptung in eigenen Worten",
        "„Zitat“ (Z. …)",
        "Wirkung erklären"
      ]
    },
    {
      titel: "Appell",
      punkte: [
        "Aufforderung an die Leser",
        "Befehlsform: Gebt …! Zieht … durch!",
        "Argument = Begründung"
      ]
    },
    {
      titel: "Zusammenfassung",
      punkte: [
        "Präsens, eigene Worte",
        "keine wörtliche Rede",
        "Zu Beginn … Danach … Zum Schluss …"
      ]
    }
  ]
});

addTest({
  id: "deutsch-zeitung-2",
  fach: "deutsch",
  kapitel: "d-10",
  art: "klassenarbeit",
  titel: "Probe-Klassenarbeit 2, Teil A: Wissen",
  beschreibung: "10 Fragen zu Zeitungen, Bericht, Reportage, Kommentar, Glosse, Online-Nachrichten.",
  quelle: "buch",
  quellenangabe: "Deutschbuch 8, Merkwissen S. 217–229",
  regeln: [
    {
      titel: "Zeitung und Bericht",
      text: "Aufmacher = wichtigster Artikel der Titelseite. Zeitungen unterscheiden sich nach Erscheinen, Verbreitung und Anspruch. Bericht: Vorspann mit Basisinformationen, Zitate von Experten für Glaubwürdigkeit."
    },
    {
      titel: "Reportage, Kommentar, Glosse",
      text: "Reportage beginnt mit einer Szene. Kommentar will zur eigenen Meinungsbildung anregen. Glosse will wachrütteln, zum Schmunzeln und Nachdenken bringen."
    },
    {
      titel: "Online",
      text: "Multimedialität = Bild, Audio, Video. Interaktivität = kommentieren, teilen, Links. Immer prüfen: Wer hat die Nachricht verfasst?"
    }
  ],
  fragen: [
    {
      typ: "auswahl",
      frage: "Was ist der „Aufmacher“?",
      optionen: [
        "Der wichtigste Artikel auf der Titelseite",
        "Die Werbung auf der letzten Seite",
        "Der Name der Zeitung"
      ],
      richtig: 0,
      regel: 0,
      erklaerung: "Der Aufmacher ist der Hauptartikel der Titelseite (S. 217)."
    },
    {
      typ: "auswahl",
      frage: "Wonach kann man Zeitungen unterscheiden?",
      optionen: [
        "Erscheinungshäufigkeit, Verbreitungsgebiet, journalistischer Anspruch",
        "Nur nach dem Preis",
        "Nur nach der Farbe"
      ],
      richtig: 0,
      regel: 0,
      erklaerung: "Tages-/Wochenzeitung, regional/überregional, seriös/Boulevard (S. 217)."
    },
    {
      typ: "auswahl",
      frage: "„Neues Kino eröffnet in der Innenstadt“ gehört ins Ressort …",
      optionen: [
        "Wirtschaft",
        "Kultur",
        "Sport"
      ],
      richtig: 1,
      regel: 0,
      erklaerung: "Kino = Kultur (oder Lokales)."
    },
    {
      typ: "auswahl",
      frage: "Was steht beim Bericht im Vorspann (Lead)?",
      optionen: [
        "Die Basisinformationen",
        "Die Meinung des Autors",
        "Ein Witz"
      ],
      richtig: 0,
      regel: 0,
      erklaerung: "Der Vorspann fasst die wichtigsten Informationen zusammen (S. 220)."
    },
    {
      typ: "auswahl",
      frage: "Warum enthalten Berichte oft Zitate von Experten?",
      optionen: [
        "Sie dienen der Glaubwürdigkeit",
        "Sie sollen die Leser ablenken",
        "Sie ersetzen die W-Fragen"
      ],
      richtig: 0,
      regel: 0,
      erklaerung: "Zitate von Experten und Betroffenen machen den Bericht glaubwürdig und lebendig (S. 220)."
    },
    {
      typ: "auswahl",
      frage: "Eine Reportage beginnt meist mit …",
      optionen: [
        "einer interessanten Szene",
        "einer Zusammenfassung aller W-Fragen",
        "einem Appell"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "Szenischer Einstieg weckt die Neugier (S. 223)."
    },
    {
      typ: "auswahl",
      frage: "Ziel eines Kommentars ist es, …",
      optionen: [
        "Leser zur eigenen Meinungsbildung anzuregen",
        "nur Fakten aufzuzählen",
        "eine Geschichte zu erfinden"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "S. 225."
    },
    {
      typ: "auswahl",
      frage: "Eine Glosse will vor allem …",
      optionen: [
        "wachrütteln, zum Schmunzeln und Nachdenken bringen",
        "sachlich informieren",
        "Werbung machen"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "S. 226."
    },
    {
      typ: "auswahl",
      frage: "„Multimedialität“ bedeutet …",
      optionen: [
        "Es gibt Bild-, Audio- und Videobeiträge",
        "Man kann kommentieren",
        "Die Zeitung erscheint täglich"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "S. 229. Kommentieren = Interaktivität."
    },
    {
      typ: "auswahl",
      frage: "Welche Frage sollte man sich bei Nachrichten im Netz immer stellen?",
      optionen: [
        "Wer hat die Nachricht verfasst?",
        "Wie viele Likes hat sie?",
        "Ist sie lustig?"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "Zuverlässigkeit prüfen: Wer ist der Urheber? (S. 229)"
    }
  ],
  spickzettel: [
    {
      titel: "Merken",
      punkte: [
        "Aufmacher = Hauptartikel",
        "Kommentar → Meinungsbildung",
        "Glosse → Schmunzeln, Nachdenken",
        "Multimedialität = Bild, Ton, Video"
      ]
    }
  ]
});

window.BAUPLAENE.push(
{
  id: "bp-d10-repaircafe",
  fach: "deutsch",
  kapitel: "d-10",
  quelle: "ergaenzt",
  titel: "Probe-Klassenarbeit 2, Teil B: Online-Reportage „Repair-Café“",
  ziel: "Eine Online-Reportage untersuchen: Einleitung, Absatzfunktionen, Zusammenfassung, Merkmale mit Zitaten, Diagramm, Online-Elemente (34 Punkte).",
  aufgabeTitel: "Aufgaben",
  aufgabe: "<ol><li>Schreibe einen Einleitungssatz: Autor, Titel, Textsorte, Quelle und Thema (worum geht es im Kern?). <small>(4 P.)</small></li><li>Ordne jedem Absatz A–E seine Funktion zu: führt in das Thema ein · verdeutlicht die Arbeit (zweimal) · weist auf Probleme hin · formuliert Wünsche. <small>(5 P.)</small></li><li>Fasse den Hauptteil zusammen: alle Absätze A–E, eigene Worte, Präsens, keine wörtliche Rede, Satzverknüpfungen. <small>(10 P.)</small></li><li>Weise nach, dass der Text eine Reportage ist: drei Merkmale, je mit Zitat, Zeile und Wirkung. <small>(9 P.)</small></li><li>a) Was stellt das Diagramm dar? Nenne genau, was gezählt wird, und das Wichtigste. b) Welche Textstelle aus Absatz B passt dazu? (mit Zeile) <small>(3 P.)</small></li><li>Nenne zwei Online-Elemente und erkläre jeweils ihre Funktion. <small>(3 P.)</small></li></ol><p><small>Diagramm: Elektro 45 %, Kleidung 25 %, Fahrrad 15 %, Spielzeug 10 %, Sonstiges 5 % (Übungszahlen, ausgedacht).</small></p>",
  material: {
    titel: "Text (neu geschrieben, nicht aus dem Buch)",
    text: "<div class=\"zeilen\"><div class=\"meta\">Online-Ausgabe · Ressort Lokales · Von Tim Kessler</div><h3>Hier wird nichts weggeworfen</h3><p class=\"lead\">Kaputter Toaster, zerrissene Hose, quietschendes Fahrrad? Im Repair-Café wird repariert statt weggeworfen. Ein Besuch.</p><ol ><li><b class=\"abs\">A</b> Ein leises Surren erfüllt den Raum. Hans Becker, 71, beugt sich</li><li>über einen alten Toaster und schraubt vorsichtig das Gehäuse</li><li>auf. Neben ihm sitzt die zwölfjährige Mia und hält die Lampe.</li><li>„Jetzt kommt der spannende Teil“, flüstert er. Es riecht nach</li><li>Lötzinn und frischem Kuchen.</li><li><b class=\"abs\">B</b> Jeden ersten Samstag im Monat öffnet im Gemeindehaus das</li><li><u>Repair-Café</u>. Ehrenamtliche Helferinnen und Helfer reparieren</li><li>dort kostenlos, was sonst im Müll landen würde: Lampen, Radios,</li><li>Hosen oder Fahrräder. „Wir wollen zeigen, dass man Dinge nicht</li><li>sofort wegwerfen muss“, erklärt Organisatorin Petra Lang. Wer</li><li>etwas Kaputtes mitbringt, repariert es gemeinsam mit einem</li><li>Profi – und lernt dabei selbst etwas.</li><li><b class=\"abs\">C</b> An den langen Tischen ist jeder Platz besetzt. Eine Nähmaschine</li><li>rattert, irgendwo quietscht eine Fahrradkette. Ein Mann jubelt,</li><li>als sein Radio plötzlich wieder knistert. Mia strahlt über das</li><li>ganze Gesicht: Der Toaster wird wieder warm. „Den hätte meine</li><li>Oma fast weggeschmissen“, sagt sie stolz.</li><li><b class=\"abs\">D</b> Doch nicht alles lässt sich retten. Bei vielen neuen Geräten</li><li>sind die Teile verklebt statt verschraubt, <u>Ersatzteile</u> gibt es</li><li>oft gar nicht. „Manche Hersteller machen es uns richtig</li><li>schwer“, sagt Hans Becker. Außerdem fehlen Helfer: Von den</li><li>zwölf Ehrenamtlichen sind die meisten über sechzig.</li><li><b class=\"abs\">E</b> Petra Lang wünscht sich deshalb, dass mehr junge Leute</li><li><u>mitmachen</u>. „Wer einmal etwas selbst repariert hat, wirft nicht</li><li>mehr so schnell etwas weg“, sagt sie. Mia hat sich schon für</li><li>nächsten Monat angemeldet. Dann will sie ihr altes Fahrrad</li><li>mitbringen.</li></ol></div>"
  },
  schritte: [
    {
      titel: "Text zweimal lesen",
      text: "Erst überfliegen, dann genau lesen. Wichtiges markieren, Absätze A–E im Blick behalten."
    },
    {
      titel: "Zauberformel benutzen",
      text: "Behauptung in eigenen Worten → „Zitat“ → (Z. …) → Wirkung. <b>Nie nur Zeilen angeben!</b>"
    },
    {
      titel: "Aufgaben der Reihe nach",
      text: "Jede Aufgabe mit Nummer beantworten. Auf die Punktzahl achten: viele Punkte = ausführlich schreiben."
    },
    {
      titel: "Überprüfen",
      text: "Präsens? Eigene Worte? Namen und Nomen groß? das/dass? Anführungszeichen „…“?"
    }
  ],
  hilfen: [
    {
      titel: "Satzanfänge für die Zusammenfassung",
      punkte: [
        "Zu Beginn zeigt die Reportage …",
        "Anschließend erfährt man, dass …",
        "Danach schildert der Autor …",
        "Im Anschluss wird deutlich, dass …",
        "Zum Schluss …"
      ]
    }
  ],
  schreiben: {
    platzhalter: "1. In der Online-Reportage „…“ von … geht es um …"
  },
  checkliste: [
    "Einleitung: Autor, Titel, Textsorte, Quelle, Thema in einem Satz",
    "Absatzfunktionen A–E zugeordnet",
    "Zusammenfassung: alle Absätze, Präsens, eigene Worte",
    "Keine wörtliche Rede in der Zusammenfassung",
    "Drei Merkmale mit Zitat, Zeile und Wirkung",
    "Diagramm: was gezählt wird und das Wichtigste, Textstelle mit Zeile",
    "Zwei Online-Elemente mit Funktion",
    "Rechtschreibung geprüft: groß/klein, das/dass, „…“"
  ],
  muster: "<p><b>Absatzfunktionen:</b> A führt in das Thema ein · B und C verdeutlichen die Arbeit · D weist auf Probleme hin · E formuliert Wünsche.</p><h3>Aufgabe 1</h3><p>In der Online-Reportage „Hier wird nichts weggeworfen“ von Tim Kessler, erschienen in der Online-Ausgabe einer Zeitung im Ressort Lokales, geht es um ein Repair-Café, in dem Ehrenamtliche kaputte Dinge kostenlos reparieren, das aber mit schwer reparierbaren Geräten und fehlenden Helfern zu kämpfen hat.</p><p>Je 1 P.: Autor · Titel · Textsorte · Thema. Details wie Namen von Personen gehören nicht in die Einleitung.</p><h3>Aufgabe 3</h3><p>Zu Beginn zeigt die Reportage, wie ein älterer Helfer zusammen mit einem Mädchen einen kaputten Toaster öffnet. Anschließend erfährt man, dass das Repair-Café einmal im Monat im Gemeindehaus stattfindet und Ehrenamtliche dort kostenlos Geräte, Kleidung oder Fahrräder reparieren. Die Organisatorin erklärt, man wolle zeigen, dass man Dinge nicht sofort wegwerfen müsse. Danach schildert der Autor die volle, lebhafte Werkstatt, in der mehrere Reparaturen gelingen, auch der Toaster des Mädchens. Im Anschluss wird deutlich, dass nicht alles zu retten ist, weil neue Geräte oft verklebt sind und Ersatzteile fehlen. Außerdem gibt es zu wenige, meist ältere Helfer. Zum Schluss wünscht sich die Organisatorin mehr junge Leute, und das Mädchen hat sich bereits für den nächsten Termin angemeldet.</p><p><b>Punkte:</b> alle Absätze A–E (5) · Präsens und eigene Worte (2) · keine wörtliche Rede (2) · Satzverknüpfungen (1).</p><h3>Aufgabe 4</h3><ul><li><b>Szenischer Einstieg:</b> „Ein leises Surren erfüllt den Raum.“ (Z. 1) Der Leser ist sofort mitten in der Werkstatt.</li><li><b>Präsens:</b> „beugt sich“ (Z. 1), „schraubt“ (Z. 2) Man hat das Gefühl, live dabei zu sein.</li><li><b>Sinneseindrücke:</b> „Es riecht nach Lötzinn und frischem Kuchen“ (Z. 4–5), „Eine Nähmaschine rattert“ (Z. 13–14) Man kann sich den Ort vorstellen.</li><li><b>Ausdrucksstarke Verben:</b> „rattert“, „quietscht“, „jubelt“ (Z. 14) machen den Text lebendig.</li><li><b>Zitate:</b> „Wir wollen zeigen, …“ (Z. 9–10) Der Text wird glaubwürdig und persönlich.</li><li><b>Sachliche Informationen:</b> „Jeden ersten Samstag im Monat …“ (Z. 6) beantwortet die W-Fragen.</li></ul><p>Je Merkmal 3 P.: Merkmal (1) · Zitat mit Zeile (1) · Wirkung (1).</p><h3>Aufgabe 5</h3><p>a) Das Balkendiagramm zeigt, welche Dinge im letzten Jahr im Repair-Café repariert wurden, in Prozent. Am häufigsten sind Elektrogeräte (45 %), danach Kleidung (25 %) und Fahrräder (15 %). (2 P.)</p><p>b) „Lampen, Radios, Hosen oder Fahrräder“ (Z. 8–9) (1 P.)</p><h3>Aufgabe 6</h3><ul><li><b>Video</b>: Man sieht und hört, wie es im Repair-Café zugeht (Multimedialität, anschaulicher).</li><li><b>Links</b>, z. B. „Ersatzteile“ (Z. 19): weiterführende Informationen.</li><li><b>Kommentarfunktion</b> (31): Leser können ihre Meinung äußern (Interaktivität).</li><li><b>Teilen</b>: Artikel weiterverbreiten.</li></ul>",
  musterHinweis: "Punkte stehen bei jeder Aufgabe. Notenschlüssel für die ganze Arbeit (60 P.): ab 52 sehr gut, 44 gut, 36 befriedigend, 27 ausreichend (Beispiel)."
},
{
  id: "bp-d10-glosse",
  fach: "deutsch",
  kapitel: "d-10",
  quelle: "ergaenzt",
  titel: "Probe-Klassenarbeit 2, Teil C: Glosse „Klassenchat“",
  ziel: "Eine Glosse untersuchen: Meinung, Übertreibung, Ironie, Abgrenzung zum Kommentar, Appell (16 Punkte).",
  aufgabeTitel: "Aufgaben",
  aufgabe: "<ol start=\"7\"><li>Welche Meinung hat die Autorin zum Klassenchat? Belege mit einem Zitat. <small>(3 P.)</small></li><li>Nenne zwei Übertreibungen mit Zeile. <small>(4 P.)</small></li><li>Die Autorin ist ironisch: Sie schreibt das Gegenteil von dem, was sie meint. Nenne zwei ironische Stellen und erkläre, was sie wirklich meint. <small>(4 P.)</small></li><li>Begründe mit zwei Merkmalen, warum der Text eine Glosse und kein Kommentar ist. <small>(3 P.)</small></li><li>Ein Kommentar zum gleichen Thema würde mit einem Appell enden. Formuliere einen passenden Appell. <small>(2 P.)</small></li></ol>",
  material: {
    titel: "Text (neu geschrieben, nicht aus dem Buch)",
    text: "<div class=\"zeilen\"><div class=\"meta\">Online-Ausgabe · Ressort Positionen · Von Jana Ott</div><h3>Der Klassenchat – ein Wunder der Technik</h3><ol ><li>Es gibt sie, die großen Erfindungen der Menschheit: das Rad,</li><li>der Buchdruck – und der Klassenchat. Wer ihn hat, braucht</li><li>nie wieder Ruhe. Um 23.47 Uhr will Ben wissen, ob morgen Sport</li><li>ist. Zwölf Leute antworten mit „Keine Ahnung“, drei mit einem</li><li>Daumen, einer schickt ein Katzenvideo. Um 23.58 Uhr ist klar:</li><li>Niemand weiß es, aber alle sind wach.</li><li>Morgens zeigt das Handy 437 ungelesene Nachrichten. Das</li><li>Wichtigste steht natürlich ganz unten: „Ach so, Sport fällt</li><li>aus.“ Genial! Früher hätte man dafür einfach auf den</li><li>Vertretungsplan geschaut. Aber wer will schon so altmodisch sein?</li><li>Ich jedenfalls freue mich auf heute Nacht. Vielleicht erfahren</li><li>wir endlich, ob es morgen Hausaufgaben in Mathe gibt.</li></ol></div>"
  },
  schritte: [
    {
      titel: "Text zweimal lesen",
      text: "Erst überfliegen, dann genau lesen. Wichtiges markieren, Absätze A–E im Blick behalten."
    },
    {
      titel: "Zauberformel benutzen",
      text: "Behauptung in eigenen Worten → „Zitat“ → (Z. …) → Wirkung. <b>Nie nur Zeilen angeben!</b>"
    },
    {
      titel: "Aufgaben der Reihe nach",
      text: "Jede Aufgabe mit Nummer beantworten. Auf die Punktzahl achten: viele Punkte = ausführlich schreiben."
    },
    {
      titel: "Überprüfen",
      text: "Präsens? Eigene Worte? Namen und Nomen groß? das/dass? Anführungszeichen „…“?"
    }
  ],
  hilfen: [
    {
      titel: "Glosse oder Kommentar?",
      punkte: [
        "Glosse: kurz, zugespitzt, humorvoll, spöttisch, ironisch, Übertreibung",
        "Kommentar: Argumente, Gegenargument, Appell, will überzeugen",
        "Ironie = man sagt das Gegenteil von dem, was man meint"
      ]
    }
  ],
  schreiben: {
    platzhalter: "7. Die Autorin findet den Klassenchat …"
  },
  checkliste: [
    "Meinung der Autorin mit Zitat belegt",
    "Zwei Übertreibungen mit Zeile",
    "Zwei ironische Stellen und was gemeint ist",
    "Zwei Merkmale: warum Glosse, nicht Kommentar",
    "Appell in Befehlsform formuliert",
    "Rechtschreibung geprüft"
  ],
  muster: "<h3>Aufgabe 7</h3><p>Die Autorin findet den Klassenchat nervig und wenig nützlich, weil er spät nachts stört und wichtige Infos untergehen (2 P.). Beleg z. B.: „Niemand weiß es, aber alle sind wach.“ (Z. 6) (1 P.)</p><h3>Aufgabe 8</h3><ul><li>Der Klassenchat wird neben „das Rad, der Buchdruck“ als große Erfindung der Menschheit genannt (Z. 1–2).</li><li>„Wer ihn hat, braucht nie wieder Ruhe.“ (Z. 2–3)</li><li>„437 ungelesene Nachrichten“ (Z. 7)</li></ul><p>Je Übertreibung mit Zeile 2 P.</p><h3>Aufgabe 9</h3><ul><li>„Genial!“ (Z. 9): Sie meint, dass es überhaupt nicht genial ist, die wichtige Info ganz unten zu finden.</li><li>„Aber wer will schon so altmodisch sein?“ (Z. 10): Sie meint, der Vertretungsplan wäre eigentlich viel besser.</li><li>„Ich jedenfalls freue mich auf heute Nacht.“ (Z. 11): Sie freut sich nicht, sondern ist genervt.</li></ul><h3>Aufgabe 10</h3><p>Es ist eine Glosse, weil sie humorvoll, spöttisch und ironisch geschrieben ist und mit Übertreibungen arbeitet. Anders als ein Kommentar argumentiert sie nicht sachlich mit Argumenten und Gegenargumenten und enthält keinen Appell. Sie will zum Schmunzeln und Nachdenken bringen.</p><h3>Aufgabe 11</h3><p>z. B.: „Liebe Klasse, schreibt nach 21 Uhr nichts mehr in den Chat und schaut morgens auf den Vertretungsplan!“ Wichtig: Aufforderung in Befehlsform, an die Leser gerichtet.</p>"
},
{
  id: "bp-d10-buecherbus-b4",
  fach: "deutsch",
  kapitel: "d-10",
  quelle: "ergaenzt",
  titel: "Nochmal selbst: Merkmale der Reportage „Bücherbus“",
  ziel: "Aufgabe B4 aus Probearbeit 1 ohne Musterlösung schreiben: drei Merkmale der Reportage mit Zitat, Zeile und Wirkung (9 Punkte).",
  aufgabeTitel: "Aufgabe",
  aufgabe: "<p>Weise nach, dass es sich um eine Reportage handelt. Nenne <b>drei</b> Merkmale und belege jedes mit einem Zitat und Zeilenangabe. Erkläre jeweils die Wirkung.</p>",
  material: {
    titel: "Text aus Probearbeit 1 (neu geschrieben, nicht aus dem Buch)",
    text: "<div class=\"zeilen\"><div class=\"meta\">Online-Ausgabe · Ressort Lokales · Von Lena Brandt</div><h3>Bücher auf vier Rädern</h3><p class=\"lead\">Wo es keine Bücherei gibt, kommt die Bücherei eben zu den Leserinnen und Lesern. Ein Vormittag im Bücherbus der Stadtbibliothek.</p><ol ><li><b class=\"abs\">A</b> Es ist kurz nach acht, als Jonas Weber den Motor anlässt.</li><li>Der Bus brummt, im Laderaum klappern leise die Regale.</li><li>Rund 4000 Bücher, Comics und Hörspiele stehen hier dicht</li><li>an dicht. Auf dem Armaturenbrett klebt ein Zettel:</li><li>„Grundschule Am Wald – 8:45 Uhr“. Weber grinst. „Da warten</li><li>die Ungeduldigsten“, sagt er und biegt auf die Hauptstraße.</li><li><b class=\"abs\">B</b> Der Bücherbus der <u>Stadtbibliothek</u> ist seit 1998 unterwegs.</li><li>An fünf Tagen in der Woche fährt er 22 Haltestellen an, vor</li><li>allem in Stadtteilen, in denen es keine eigene Bücherei gibt.</li><li>„Viele Familien haben kein Auto. Für sie wäre der Weg in die</li><li>Zentralbibliothek zu weit“, erklärt Bibliotheksleiterin Sabine</li><li>Kurz. Wer einen <u>Leseausweis</u> hat, kann im Bus ausleihen und</li><li>zurückgeben – genau wie in der großen Bibliothek.</li><li><b class=\"abs\">C</b> Vor der Grundschule warten schon zwanzig Kinder. Kaum</li><li>öffnet sich die Tür, riecht es nach Papier und ein bisschen</li><li>nach Kaffee. Die Kinder flitzen zwischen den schmalen Regalen</li><li>hindurch, ein Mädchen presst drei Pferdebücher an die Brust.</li><li>Ein Junge flüstert: „Gibt es den neuen Band schon?“ Weber</li><li>zieht ihn mit einem Augenzwinkern aus dem obersten Fach. Der</li><li>Junge strahlt, als hätte er einen Schatz gefunden.</li><li><b class=\"abs\">D</b> Doch die Zukunft des Busses ist unsicher. Das Fahrzeug ist</li><li>26 Jahre alt, im Winter fällt oft die Heizung aus, und</li><li>Ersatzteile werden immer teurer. Ein neuer Bücherbus würde</li><li>rund 400 000 Euro kosten. „Ohne <u>Spenden</u> oder Hilfe vom Land</li><li>schaffen wir das nicht“, sagt Sabine Kurz. Dabei wird der Bus</li><li>immer beliebter: Im vergangenen Jahr wurden dort mehr als</li><li>60 000 Medien ausgeliehen.</li><li><b class=\"abs\">E</b> Um zwölf Uhr klappt Jonas Weber die Treppe ein. Er wünscht</li><li>sich, dass die Stadt den Bus nicht aufgibt. „Für manche</li><li>Kinder ist das hier der einzige Ort, an dem sie Bücher in die</li><li>Hand nehmen“, sagt er. Dann startet er den Motor. Die nächste</li><li>Haltestelle wartet.</li></ol></div>"
  },
  schritte: [
    {
      titel: "Merkmale suchen",
      text: "Szenischer Einstieg? Präsens? Sinneseindrücke? Ausdrucksstarke Verben? Zitate? Sachliche Infos?"
    },
    {
      titel: "Drei auswählen",
      text: "Nimm die drei, zu denen du die besten Zitate findest."
    },
    {
      titel: "Zauberformel",
      text: "Merkmal → „Zitat“ (Z. …) → Wirkung. Überleitungen: Zum einen … Außerdem … Schließlich …"
    }
  ],
  schreiben: {
    platzhalter: "Dass dieser Text eine Reportage ist, erkennt man an mehreren Merkmalen. Zum einen …"
  },
  checkliste: [
    "Drei verschiedene Merkmale",
    "Jedes mit Zitat in „…“ und Zeile",
    "Jedes mit einem Satz zur Wirkung",
    "Überleitungen zwischen den Merkmalen",
    "Selbst geschrieben, nicht abgeschrieben"
  ],
  muster: "<p>Je Merkmal 3 Punkte: Merkmal nennen (1), Zitat mit Zeile (1), erklären, was es bewirkt (1). Mögliche Merkmale:</p><ul><li><b>Direkter, szenischer Einstieg:</b> „Es ist kurz nach acht, als Jonas Weber den Motor anlässt.“ (Z. 1) Der Leser ist sofort mitten im Geschehen.</li><li><b>Präsens vermittelt Live-Gefühl:</b> „Der Bus brummt“ (Z. 2), „Weber grinst“ (Z. 5). Man hat das Gefühl, gerade dabei zu sein.</li><li><b>Anschaulichkeit durch Sinneseindrücke:</b> hören „klappern leise die Regale“ (Z. 2), riechen „riecht es nach Papier“ (Z. 15).</li><li><b>Ausdrucksstarke Verben und sprachliche Bilder:</b> „flitzen“ (Z. 16), „presst … an die Brust“ (Z. 17), Vergleich „als hätte er einen Schatz gefunden“ (Z. 20).</li><li><b>Zitate von Personen:</b> „Viele Familien haben kein Auto …“ (Z. 10–11) machen den Text lebendig und glaubwürdig.</li><li><b>Sachliche Informationen (W-Fragen):</b> „seit 1998 unterwegs“, „22 Haltestellen“ (Z. 7–8).</li></ul>"
}
);
