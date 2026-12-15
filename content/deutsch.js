/* Deutsch – Tests */

addTest({
  id: "deutsch-das-dass-1",
  fach: "deutsch",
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
