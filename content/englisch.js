/* Englisch – Tests */

addTest({
  id: "englisch-past-vs-present-perfect-1",
  fach: "englisch",
  titel: "Simple past oder present perfect?",
  beschreibung: "Signalwörter erkennen und die richtige Zeitform bilden.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Simple past: abgeschlossen, mit Zeitpunkt",
      text: "Etwas ist zu einem <b>bestimmten Zeitpunkt in der Vergangenheit</b> passiert und vorbei. Bildung: Verb + <b>-ed</b> oder unregelmäßige 2. Form.",
      beispiele: ["Signalwörter: <b>yesterday, last week, ago, in 2020, when</b>", "I <b>visited</b> London last year. · He <b>went</b> home."]
    },
    {
      titel: "Present perfect: Ergebnis zählt, Zeitpunkt egal",
      text: "Etwas hat <b>Bedeutung für jetzt</b>, oder es dauert bis jetzt an. Bildung: <b>have/has</b> + 3. Form (past participle).",
      beispiele: ["Signalwörter: <b>ever, never, already, yet, just, since, for, so far</b>", "She <b>has never been</b> to Paris. · We <b>have lived</b> here since 2020."]
    },
    {
      titel: "Wichtige unregelmäßige Verben",
      text: "be – was/were – been · go – went – gone · see – saw – seen · eat – ate – eaten · write – wrote – written · buy – bought – bought"
    }
  ],
  fragen: [
    { typ: "eingabe", sprache: "en", frage: "I ___ London last year. <i>(visit)</i>", antworten: ["visited"], regel: 0,
      erklaerung: "„last year“ ist ein fester Zeitpunkt → simple past: <b>visited</b>." },
    { typ: "eingabe", sprache: "en", frage: "She ___ to Paris. <i>(never / be)</i>", antworten: ["has never been"], regel: 1,
      erklaerung: "„never“ ist ein Signalwort fürs present perfect: she <b>has never been</b>." },
    { typ: "eingabe", sprache: "en", frage: "We ___ here since 2020. <i>(live)</i>", antworten: ["have lived", "'ve lived"], regel: 1,
      erklaerung: "„since“ → dauert bis jetzt an → present perfect: <b>have lived</b>." },
    { typ: "auswahl", frage: "___ you ever ___ sushi?", optionen: ["Have … eaten", "Did … eat", "Have … ate", "Do … eaten"], richtig: 0, regel: 1,
      erklaerung: "„ever“ → present perfect: <b>Have</b> you ever <b>eaten</b> sushi?" },
    { typ: "eingabe", sprache: "en", frage: "Yesterday he ___ to school by bus. <i>(go)</i>", antworten: ["went"], regel: 0,
      erklaerung: "„yesterday“ → simple past. go ist unregelmäßig: <b>went</b>." },
    { typ: "auswahl", frage: "Welches Signalwort gehört zum <b>simple past</b>?", optionen: ["ago", "already", "since", "yet"], richtig: 0, regel: 0,
      erklaerung: "<b>ago</b> (two days ago) nennt einen Zeitpunkt in der Vergangenheit → simple past." },
    { typ: "eingabe", sprache: "en", frage: "They ___ their homework. <i>(just / finish)</i>", antworten: ["have just finished", "'ve just finished"], regel: 1,
      erklaerung: "„just“ → present perfect: they <b>have just finished</b>." },
    { typ: "eingabe", sprache: "en", frage: "Wie heißt die 3. Form (past participle) von <b>write</b>?", antworten: ["written"], regel: 2,
      erklaerung: "write – wrote – <b>written</b> (mit zwei t)." },
    { typ: "wahrfalsch", frage: "Der Satz „I have seen him yesterday.“ ist richtig.", richtig: false, regel: 0,
      erklaerung: "Falsch! „yesterday“ verlangt simple past: I <b>saw</b> him yesterday." },
    { typ: "eingabe", sprache: "en", frage: "Wie heißt die 2. Form (simple past) von <b>buy</b>?", antworten: ["bought"], regel: 2,
      erklaerung: "buy – <b>bought</b> – bought." }
  ],
  spickzettel: [
    { titel: "Simple past", punkte: ["Zeitpunkt in der Vergangenheit, vorbei", "Verb + -ed / 2. Form", "yesterday, last …, … ago, in 2020"] },
    { titel: "Present perfect", punkte: ["have/has + 3. Form", "Ergebnis zählt jetzt oder dauert bis jetzt", "ever, never, already, yet, just, since, for"] },
    { titel: "since oder for?", punkte: ["<b>since</b> + Zeitpunkt (since 2020, since Monday)", "<b>for</b> + Zeitraum (for two years, for a week)"] },
    { titel: "Unregelmäßig", punkte: ["be – was/were – been", "go – went – gone", "see – saw – seen", "write – wrote – written", "buy – bought – bought"] }
  ]
});
