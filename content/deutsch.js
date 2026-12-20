/* Deutsch – Tests */

addTest({
  id: "deutsch-das-dass-1",
  fach: "deutsch",
  kapitel: "d-13",
  art: "klassenarbeit",
  titel: "„das“ oder „dass“?",
  beschreibung: "Mit der Ersatzprobe sicher entscheiden.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Die Ersatzprobe",
      text: "Kannst du das Wort durch <b>dieses</b>, <b>jenes</b> oder <b>welches</b> ersetzen, schreibst du <b>das</b> mit einem s. Geht das nicht, schreibst du <b>dass</b>.",
      beispiele: ["Das Buch, <b>das</b> (welches) dort liegt … → das", "Ich glaube, <b>dass</b> es regnet. (welches? ✘) → dass"]
    },
    {
      titel: "„das“ ist Artikel oder Pronomen",
      text: "<b>das</b> steht als Artikel vor einem Nomen (<i>das Haus</i>), als Relativpronomen nach einem Komma und bezieht sich auf ein Nomen (<i>das Kind, das lacht</i>) oder als Demonstrativpronomen (<i>Das stimmt.</i>)."
    },
    {
      titel: "„dass“ ist eine Konjunktion",
      text: "<b>dass</b> leitet einen Nebensatz ein, oft nach Verben wie <i>glauben, wissen, hoffen, sagen, denken</i>. Das Verb steht dann am Ende des Nebensatzes.",
      beispiele: ["Er hofft, <b>dass</b> er gewinnt."]
    }
  ],
  fragen: [
    { typ: "eingabe", frage: "Ich glaube, ___ es morgen regnet.", antworten: ["dass"], grossKlein: true, regel: 0,
      erklaerung: "„Ich glaube, welches es morgen regnet“ ergibt keinen Sinn → <b>dass</b>." },
    { typ: "eingabe", frage: "Das Buch, ___ auf dem Tisch liegt, gehört mir.", antworten: ["das"], grossKlein: true, regel: 1,
      erklaerung: "„Das Buch, welches auf dem Tisch liegt“ passt → <b>das</b> (Relativpronomen)." },
    { typ: "eingabe", frage: "___ ist eine gute Idee! <i>(Satzanfang)</i>", antworten: ["Das"], grossKlein: true, regel: 1,
      erklaerung: "„Dieses ist eine gute Idee“ passt → <b>Das</b>, groß, weil es am Satzanfang steht." },
    { typ: "eingabe", frage: "Er hofft, ___ er das Spiel gewinnt.", antworten: ["dass"], grossKlein: true, regel: 2,
      erklaerung: "Nach „hoffen“ folgt ein Nebensatz mit <b>dass</b>; das Verb „gewinnt“ steht am Ende." },
    { typ: "eingabe", frage: "Das Kind, ___ im Garten spielt, ist meine Schwester.", antworten: ["das"], grossKlein: true, regel: 1,
      erklaerung: "„Das Kind, welches im Garten spielt“ → <b>das</b>." },
    { typ: "eingabe", frage: "Weißt du, ___ wir morgen frei haben?", antworten: ["dass"], grossKlein: true, regel: 2,
      erklaerung: "„Weißt du, welches wir morgen frei haben?“ geht nicht → <b>dass</b>." },
    { typ: "auswahl", frage: "Durch welches Wort kannst du „das“ bei der Ersatzprobe ersetzen?", optionen: ["welches", "weil", "obwohl", "damit"], richtig: 0, regel: 0,
      erklaerung: "<b>welches</b> (oder dieses, jenes). Klappt das, schreibst du „das“." },
    { typ: "wahrfalsch", frage: "Nach einem Komma steht immer „dass“.", richtig: false, regel: 1,
      erklaerung: "Falsch! Nach einem Komma kann auch das Relativpronomen <b>das</b> stehen: „Das Auto, das dort parkt …“." },
    { typ: "auswahl", frage: "Welcher Satz ist richtig?", optionen: ["Ich weiß, dass das stimmt.", "Ich weiß, das dass stimmt.", "Ich weiß, das das stimmt.", "Ich weiß, dass dass stimmt."], richtig: 0, regel: 0,
      erklaerung: "Erst die Konjunktion <b>dass</b> (welches? ✘), dann das Pronomen <b>das</b> (dieses stimmt ✔)." }
  ],
  spickzettel: [
    { titel: "Ersatzprobe", punkte: ["Ersetzbar durch <b>dieses / jenes / welches</b> → <b>das</b>", "Nicht ersetzbar → <b>dass</b>"] },
    { titel: "das", punkte: ["Artikel: das Haus", "Relativpronomen: das Kind, das lacht", "Demonstrativpronomen: Das stimmt."] },
    { titel: "dass", punkte: ["Konjunktion, leitet Nebensatz ein", "oft nach glauben, wissen, hoffen, sagen, denken", "Verb steht am Ende: …, dass er gewinnt."] }
  ]
});

addTest({
  id: "deutsch-konjunktiv-1",
  fach: "deutsch",
  kapitel: "d-13",
  art: "uebung",
  titel: "Konjunktiv I und II, indirekte Rede",
  beschreibung: "Konjunktiv bilden, indirekte Rede richtig wiedergeben, Ersatzformen nutzen.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Konjunktiv I bilden",
      text: "Infinitiv-Stamm + Endung: ich geh<b>e</b>, du geh<b>est</b>, er/sie/es geh<b>e</b>, wir geh<b>en</b>, ihr geh<b>et</b>, sie geh<b>en</b>. Am wichtigsten ist die 3. Person Singular.",
      beispiele: ["er hat → er <b>habe</b>", "sie kommt → sie <b>komme</b>", "er kann → er <b>könne</b>", "Ausnahme sein: ich sei, du seist, er <b>sei</b>, wir seien, sie seien"]
    },
    {
      titel: "Indirekte Rede",
      text: "Was jemand gesagt hat, gibt man im <b>Konjunktiv I</b> wieder. Pronomen werden angepasst (ich → er/sie). Keine Anführungszeichen, oft mit „dass“ oder ohne.",
      beispiele: ["Tom sagt: „Ich bin müde.“ → Tom sagt, er <b>sei</b> müde.", "Lea sagt: „Ich habe Hunger.“ → Lea sagt, sie <b>habe</b> Hunger."]
    },
    {
      titel: "Ersatzform: Konjunktiv II",
      text: "Klingt der Konjunktiv I genauso wie der Indikativ (vor allem bei „wir“ und „sie“ Plural), nimmt man den <b>Konjunktiv II</b> oder <b>würde + Infinitiv</b>.",
      beispiele: ["Sie sagen: „Wir haben keine Zeit.“ → Sie sagen, sie <b>hätten</b> keine Zeit. (sie haben = Indikativ)", "Er fragte: „Kommst du mit?“ → Er fragte, ob ich <b>mitkäme</b>."]
    },
    {
      titel: "Konjunktiv II bilden und benutzen",
      text: "Vom Präteritum, oft mit Umlaut: hatte → <b>hätte</b>, war → <b>wäre</b>, kam → <b>käme</b>, ging → <b>ginge</b>. Ersatz: <b>würde + Infinitiv</b>. Benutzt für Wünsche, Irreales und höfliche Bitten.",
      beispiele: ["Wenn ich doch mehr Zeit <b>hätte</b>!", "Ich <b>würde</b> gern mitkommen.", "<b>Könntest</b> du mir helfen?"]
    }
  ],
  fragen: [
    { typ: "eingabe", frage: "Konjunktiv I: <b>er hat</b> → er ___", antworten: ["habe", "er habe"], regel: 0,
      erklaerung: "Stamm hab- + e: er habe." },
    { typ: "eingabe", frage: "Konjunktiv I: <b>sie ist</b> → sie ___", antworten: ["sei", "sie sei"], regel: 0,
      erklaerung: "sein ist unregelmäßig: er/sie/es sei." },
    { typ: "eingabe", frage: "Konjunktiv I: <b>er kann</b> → er ___", antworten: ["könne", "er könne"], regel: 0,
      erklaerung: "Infinitiv können, Stamm könn- + e: er könne." },
    { typ: "auswahl", frage: "Tom sagt: „Ich bin müde.“ Wie lautet die indirekte Rede?", optionen: ["Tom sagt, er sei müde.", "Tom sagt, ich sei müde.", "Tom sagt, er bin müde.", "Tom sagt, er seie müde."], richtig: 0, regel: 1,
      erklaerung: "Pronomen anpassen (ich → er) und Konjunktiv I von sein: er sei." },
    { typ: "auswahl", frage: "Die Schüler sagen: „Wir haben keine Zeit.“ Welche indirekte Rede ist richtig?", optionen: ["Die Schüler sagen, sie hätten keine Zeit.", "Die Schüler sagen, sie haben keine Zeit.", "Die Schüler sagen, sie habe keine Zeit.", "Die Schüler sagen, wir hätten keine Zeit."], richtig: 0, regel: 2,
      erklaerung: "Konjunktiv I „sie haben“ sieht aus wie der Indikativ. Deshalb Ersatzform Konjunktiv II: sie hätten." },
    { typ: "eingabe", frage: "Konjunktiv II: <b>wir haben</b> → wir ___", antworten: ["hätten", "wir hätten"], regel: 3,
      erklaerung: "Präteritum hatten → mit Umlaut: hätten." },
    { typ: "eingabe", frage: "Konjunktiv II: <b>ich gehe</b> → ich ___ (eine Form genügt)", antworten: ["ginge", "ich ginge", "würde gehen", "ich würde gehen"], regel: 3,
      erklaerung: "Präteritum ging → ginge. Üblicher ist heute die Ersatzform: ich würde gehen." },
    { typ: "auswahl", frage: "Welcher Satz drückt einen <b>irrealen Wunsch</b> aus?", optionen: ["Wenn ich doch mehr Zeit hätte!", "Ich habe mehr Zeit.", "Er sagt, er habe Zeit.", "Hast du Zeit?"], richtig: 0, regel: 3,
      erklaerung: "Wünsche, die (noch) nicht wahr sind, stehen im Konjunktiv II: hätte." },
    { typ: "wahrfalsch", frage: "In der indirekten Rede verwendet man in der Regel den Konjunktiv I.", richtig: true, regel: 1,
      erklaerung: "Richtig. Nur wenn der Konjunktiv I wie der Indikativ klingt, weicht man auf Konjunktiv II oder würde aus." },
    { typ: "auswahl", frage: "Er fragte: „Kommst du mit?“ Welche indirekte Rede ist richtig?", optionen: ["Er fragte, ob ich mitkäme.", "Er fragte, kommst du mit.", "Er fragte, dass ich mitkomme.", "Er fragte, ob du mitkämst?"], richtig: 0, regel: 2,
      erklaerung: "Fragen ohne Fragewort → „ob“. Pronomen anpassen (du → ich). „ich komme mit“ klingt wie der Indikativ, daher Konjunktiv II: mitkäme. Kein Fragezeichen." }
  ],
  spickzettel: [
    { titel: "Konjunktiv I (indirekte Rede)", punkte: ["Stamm + e: er habe, sie komme, er könne", "sein: er sei, sie seien", "Pronomen anpassen: ich → er/sie"] },
    { titel: "Ersatzform", punkte: ["Konj. I = Indikativ? → Konjunktiv II oder würde", "sie haben → sie hätten", "Frage ohne Fragewort → „ob“"] },
    { titel: "Konjunktiv II", punkte: ["vom Präteritum + Umlaut: hätte, wäre, käme, ginge", "Ersatz: würde + Infinitiv", "für Wünsche, Irreales, höfliche Bitten"] }
  ]
});

addTest({
  id: "deutsch-zeitung-1",
  fach: "deutsch",
  kapitel: "d-10",
  art: "klassenarbeit",
  titel: "Print- und Online-Texte: Wissen für die Klassenarbeit",
  beschreibung: "Zeitungstypen, Ressorts, Bericht, Reportage, Kommentar, Glosse und Online-Nachrichten.",
  quelle: "buch",
  quellenangabe: "Deutschbuch 8, Kapitel 10, Merkwissen S. 217–229 und „Testet euch!“ S. 237",
  regeln: [
    {
      titel: "Zeitungen und Ressorts",
      text: "Zeitungen unterscheiden sich nach Erscheinen (Tages-/Wochenzeitung), Verbreitung (regional/überregional) und Anspruch: <b>seriöse Presse</b> oder <b>Boulevardzeitung</b> (plakative Schlagzeilen, viele Bilder, auffällige Farben, wenig Text). Titelseite: <b>Zeitungskopf</b>, Schlagzeile, Titelbild, Aufmacher. Ressorts: Politik, Wirtschaft, Sport, Kultur (<b>Feuilleton</b>), Lokales."
    },
    {
      titel: "Bericht und Nachricht",
      text: "Der Bericht informiert <b>knapp und sachlich</b>. Zuerst die W-Fragen (Wer? Was? Wann? Wo?), dann Details: <b>Lead-Stil</b> = das Wichtigste zuerst. Die <b>Nachricht</b> ist die „kleine Schwester“: ganz knapp, ohne Details.",
      beispiele: [
        "Schlagzeile → Vorspann (Lead) → Haupttext"
      ]
    },
    {
      titel: "Reportage",
      text: "Informiert <b>besonders anschaulich</b>. Der Reporter schreibt aus <b>subjektiver Sicht</b> als Augenzeuge: direkter Einstieg in eine Szene, <b>Präsens</b> (Live-Gefühl), Zitate, Sinneseindrücke, ausdrucksstarke Verben, aber auch sachliche Infos."
    },
    {
      titel: "Kommentar und Glosse",
      text: "<b>Kommentar</b>: wertender Text, namentlich genannter Autor, persönliche Meinung mit Argumenten, oft Gegenargument und <b>Appell</b>. <b>Glosse</b>: kurz, zugespitzt, humorvoll, spöttisch, ironisch, Stilmittel <b>Übertreibung</b>, ohne überzeugende Argumentation."
    },
    {
      titel: "Online-Nachrichten",
      text: "<b>Interaktivität</b>: kommentieren, teilen, Links folgen, Suchfunktion. <b>Multimedialität</b>: Bild, Ton, Video. Gefahr: Hassbotschaften in Kommentaren. <b>Netiquette</b> = Benimmregeln im Internet."
    }
  ],
  fragen: [
    {
      typ: "auswahl",
      frage: "Woran erkennt man eine Boulevardzeitung?",
      optionen: [
        "Plakative Schlagzeilen, viele Bilder, auffällige Farben, wenig Text",
        "Viel Text, zurückhaltende Farben, sachliche Schlagzeilen",
        "Sie erscheint nur einmal pro Woche"
      ],
      richtig: 0,
      regel: 0,
      erklaerung: "Boulevardzeitungen sind sensationsorientiert und „reißerisch“ aufgemacht (S. 217)."
    },
    {
      typ: "auswahl",
      frage: "Wie heißt der Teil der Titelseite mit Name der Zeitung, Ausgabennummer und Datum?",
      optionen: [
        "Schlagzeile",
        "Zeitungskopf",
        "Aufmacher"
      ],
      richtig: 1,
      regel: 0,
      erklaerung: "Der Zeitungskopf steht ganz oben (S. 217). Der Aufmacher ist der wichtigste Artikel der Seite."
    },
    {
      typ: "auswahl",
      frage: "Ein anderes Wort für das Ressort Kultur ist …",
      optionen: [
        "Lokales",
        "Feuilleton",
        "Wirtschaft"
      ],
      richtig: 1,
      regel: 0,
      erklaerung: "Kultur heißt in der Zeitung auch „Feuilleton“ (S. 218)."
    },
    {
      typ: "auswahl",
      frage: "„Serena Williams erreicht das Halbfinale“ gehört ins Ressort …",
      optionen: [
        "Politik",
        "Sport",
        "Kultur"
      ],
      richtig: 1,
      regel: 0,
      erklaerung: "Ein Tennisturnier ist Sport (S. 218, Artikel A)."
    },
    {
      typ: "auswahl",
      frage: "Was bedeutet Lead-Stil?",
      optionen: [
        "Die wichtigsten Informationen stehen am Anfang",
        "Die Spannung wird bis zum Schluss aufgebaut",
        "Der Autor sagt am Anfang seine Meinung"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "Lead-Stil: das Wichtigste zuerst, wie eine umgedrehte Pyramide (S. 220)."
    },
    {
      typ: "auswahl",
      frage: "Welche Fragen beantwortet ein Bericht gleich zu Beginn?",
      optionen: [
        "Die W-Fragen: Wer? Was? Wann? Wo?",
        "Was denkt der Reporter darüber?",
        "Was sollen die Leser jetzt tun?"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "Ein Bericht beantwortet zu Beginn die wichtigsten W-Fragen (S. 220)."
    },
    {
      typ: "auswahl",
      frage: "Die „kleine Schwester“ des Berichts ist …",
      optionen: [
        "die Glosse",
        "die Nachricht (Meldung)",
        "die Reportage"
      ],
      richtig: 1,
      regel: 1,
      erklaerung: "Die Nachricht ist ganz knapp und verzichtet auf Details (S. 220)."
    },
    {
      typ: "auswahl",
      frage: "Welches Adjektiv passt zum Bericht?",
      optionen: [
        "sachlich",
        "wertend",
        "anschaulich"
      ],
      richtig: 0,
      regel: 1,
      erklaerung: "Bericht = sachlich, Reportage = anschaulich, Kommentar = wertend (S. 225, Aufgabe 3)."
    },
    {
      typ: "auswahl",
      frage: "Welches Adjektiv passt zur Reportage?",
      optionen: [
        "wertend",
        "anschaulich",
        "sachlich"
      ],
      richtig: 1,
      regel: 2,
      erklaerung: "Die Reportage informiert besonders anschaulich (S. 223)."
    },
    {
      typ: "auswahl",
      frage: "Welches Adjektiv passt zum Kommentar?",
      optionen: [
        "sachlich",
        "anschaulich",
        "wertend"
      ],
      richtig: 2,
      regel: 3,
      erklaerung: "Ein Kommentar ist ein wertender Text (S. 225)."
    },
    {
      typ: "auswahl",
      frage: "In welcher Zeitform wird eine Reportage meist geschrieben, um ein Live-Gefühl zu erzeugen?",
      optionen: [
        "Präteritum",
        "Präsens",
        "Futur"
      ],
      richtig: 1,
      regel: 2,
      erklaerung: "Das Präsens verstärkt das Gefühl, live dabei zu sein (S. 223)."
    },
    {
      typ: "auswahl",
      frage: "Der Reporter einer Reportage schreibt …",
      optionen: [
        "aus seiner subjektiven Sicht als Augenzeuge",
        "immer ohne eigene Eindrücke",
        "nur mit Zahlen und Fakten"
      ],
      richtig: 0,
      regel: 2,
      erklaerung: "Er gibt persönliche Eindrücke und Empfindungen wieder (S. 223)."
    },
    {
      typ: "auswahl",
      frage: "Ein Kommentar wird geschrieben von …",
      optionen: [
        "einer namentlich genannten Autorin oder einem Autor",
        "einer Nachrichtenagentur ohne Namen",
        "den Lesern"
      ],
      richtig: 0,
      regel: 3,
      erklaerung: "Ein namentlich genannter Autor äußert seine persönliche Meinung (S. 225)."
    },
    {
      typ: "auswahl",
      frage: "Welches Stilmittel ist typisch für die Glosse?",
      optionen: [
        "Die Übertreibung",
        "Die Statistik",
        "Die W-Fragen"
      ],
      richtig: 0,
      regel: 3,
      erklaerung: "Die Glosse ist humorvoll, spöttisch, ironisch; beliebtes Stilmittel ist die Übertreibung (S. 226)."
    },
    {
      typ: "auswahl",
      frage: "Was ist mit „Interaktivität“ bei Online-Nachrichten gemeint?",
      optionen: [
        "Leser können kommentieren, teilen und Links folgen",
        "Es gibt Videos und Tonaufnahmen",
        "Die Zeitung erscheint jeden Tag"
      ],
      richtig: 0,
      regel: 4,
      erklaerung: "Leser werden selbst aktiv (S. 229). Videos und Ton = Multimedialität."
    },
    {
      typ: "auswahl",
      frage: "Was ist die Netiquette?",
      optionen: [
        "Benimmregeln im Internet",
        "Ein Ressort für Technik",
        "Die Startseite einer Online-Zeitung"
      ],
      richtig: 0,
      regel: 4,
      erklaerung: "Netiquette = Benimmregeln im Internet (S. 227, 229)."
    },
    {
      typ: "wahrfalsch",
      frage: "„Online-Nachrichten sind häufig interaktiv, weil man sie z. B. kommentieren kann.“",
      richtig: true,
      regel: 4,
      erklaerung: "Richtig (Testet euch!, S. 237, Aussage A)."
    },
    {
      typ: "wahrfalsch",
      frage: "„Eine Glosse enthält nie die eigene Meinung des Autors.“",
      richtig: false,
      regel: 3,
      erklaerung: "Falsch: Die Glosse ist ein Meinungsbeitrag und betont subjektiv (S. 237, Aussage B)."
    },
    {
      typ: "wahrfalsch",
      frage: "„Eilmeldungen oder Live-Ticker berichten über die Ereignisse der vergangenen Woche.“",
      richtig: false,
      regel: 4,
      erklaerung: "Falsch: Sie berichten sofort und ständig aktuell (S. 237, Aussage D)."
    },
    {
      typ: "wahrfalsch",
      frage: "„Eine Reportage sollte nicht nur sachlich informieren, sondern auch anschaulich sein.“",
      richtig: true,
      regel: 2,
      erklaerung: "Richtig (S. 237, Aussage E)."
    }
  ],
  spickzettel: [
    {
      titel: "Vier Textsorten",
      punkte: [
        "Bericht → sachlich",
        "Reportage → anschaulich",
        "Kommentar → wertend",
        "Glosse → spöttisch, übertreibend"
      ]
    },
    {
      titel: "Bericht",
      punkte: [
        "W-Fragen zuerst",
        "Lead-Stil: das Wichtigste zuerst",
        "Nachricht = ganz knapp"
      ]
    },
    {
      titel: "Reportage",
      punkte: [
        "szenischer Einstieg",
        "Präsens = Live-Gefühl",
        "Zitate, Sinneseindrücke"
      ]
    },
    {
      titel: "Online",
      punkte: [
        "Interaktivität: kommentieren, teilen, Links",
        "Multimedialität: Video, Audio",
        "Netiquette = Benimmregeln"
      ]
    }
  ]
});
