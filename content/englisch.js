/* Englisch – Tests */

addTest({
  id: "englisch-past-vs-present-perfect-1",
  fach: "englisch",
  kapitel: "e-4",
  art: "klassenarbeit",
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

addTest({
  id: "englisch-conditionals-1",
  fach: "englisch",
  kapitel: "e-2",
  art: "uebung",
  titel: "If-clauses: Conditional 1, 2 und 3",
  beschreibung: "Bedingungssätze bilden und unterscheiden, plus adverbs of degree (Unit 2).",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "Conditional 1: real und möglich",
      text: "<b>if</b> + simple present, <b>will</b> + Infinitiv. Für Dinge, die wirklich passieren können.",
      beispiele: ["If it <b>rains</b> tomorrow, we<b>'ll stay</b> at home.", "Achtung: Im if-Satz steht <b>kein will</b>!"]
    },
    {
      titel: "Conditional 2: unwahrscheinlich oder nur vorgestellt",
      text: "<b>if</b> + simple past, <b>would</b> + Infinitiv. Für Gedankenspiele in der Gegenwart oder Zukunft.",
      beispiele: ["If I <b>had</b> a lot of money, I <b>would travel</b> around the world.", "If I <b>were</b> you, I'd apologise. (bei be oft <b>were</b> für alle Personen)"]
    },
    {
      titel: "Conditional 3: Vergangenheit, nicht mehr zu ändern",
      text: "<b>if</b> + past perfect (had + 3. Form), <b>would have</b> + 3. Form. Für Dinge in der Vergangenheit, die anders hätten laufen können.",
      beispiele: ["If she <b>had studied</b>, she <b>would have passed</b> the test.", "If Katrina <b>hadn't hit</b> New Orleans, many people <b>wouldn't have lost</b> their homes."]
    },
    {
      titel: "Komma",
      text: "Steht der <b>if-Satz zuerst</b>, kommt ein Komma. Steht er hinten, meist kein Komma.",
      beispiele: ["If you invite them, they will come.", "They will come if you invite them."]
    },
    {
      titel: "Adverbs of degree",
      text: "Sie sagen, <b>wie sehr</b>: very, really, quite, a bit, <b>too</b> (zu sehr), <b>so … that</b> (so …, dass), adjective + <b>enough</b> (genug).",
      beispiele: ["The gumbo was <b>too</b> spicy for me.", "The music was <b>so</b> loud <b>that</b> we couldn't talk.", "Is the water warm <b>enough</b>?"]
    }
  ],
  fragen: [
    { typ: "eingabe", sprache: "en", frage: "If it rains tomorrow, we ___ at home. <i>(stay)</i>", antworten: ["will stay", "'ll stay"], regel: 0,
      erklaerung: "Conditional 1: if + simple present (rains), Hauptsatz will + Infinitiv: will stay." },
    { typ: "eingabe", sprache: "en", frage: "If we ___ , we will miss the bus. <i>(not hurry)</i>", antworten: ["don't hurry", "do not hurry"], regel: 0,
      erklaerung: "Im if-Satz von Conditional 1 steht das simple present: we don't hurry." },
    { typ: "eingabe", sprache: "en", frage: "If I ___ a lot of money, I would travel around the world. <i>(have)</i>", antworten: ["had"], regel: 1,
      erklaerung: "Conditional 2: if + simple past (had), Hauptsatz would + Infinitiv." },
    { typ: "auswahl", frage: "If I ___ you, I'd apologise.", optionen: ["were", "am", "will be", "would be"], richtig: 0, regel: 1,
      erklaerung: "Conditional 2: if + simple past. Bei be nimmt man hier meist were, auch bei I/he/she." },
    { typ: "eingabe", sprache: "en", frage: "If she had studied, she ___ the test. <i>(pass)</i>", antworten: ["would have passed", "'d have passed"], regel: 2,
      erklaerung: "Conditional 3: if + past perfect (had studied), Hauptsatz would have + 3. Form: would have passed." },
    { typ: "eingabe", sprache: "en", frage: "They would have come if you ___ them. <i>(invite)</i>", antworten: ["had invited", "'d invited"], regel: 2,
      erklaerung: "Conditional 3: Im if-Satz steht past perfect: had invited." },
    { typ: "eingabe", sprache: "en", frage: "If Katrina hadn't hit New Orleans, many people ___ their homes. <i>(not lose)</i>", antworten: ["wouldn't have lost", "would not have lost"], regel: 2,
      erklaerung: "Conditional 3, verneint: wouldn't have + 3. Form (lose – lost – lost)." },
    { typ: "auswahl", frage: "Welcher Typ ist das? <i>„If I were you, I would call her.“</i>", optionen: ["Conditional 1", "Conditional 2", "Conditional 3"], richtig: 1, regel: 1,
      erklaerung: "if + simple past (were) und would + Infinitiv (would call) = Conditional 2." },
    { typ: "wahrfalsch", frage: "Der Satz „If it will rain, we will stay at home.“ ist richtig.", richtig: false, regel: 0,
      erklaerung: "Falsch: Im if-Satz steht kein will. Richtig: If it rains, we will stay at home." },
    { typ: "auswahl", frage: "The music was ___ loud that we couldn't talk.", optionen: ["so", "too", "such", "enough"], richtig: 0, regel: 4,
      erklaerung: "so + Adjektiv + that = so …, dass." },
    { typ: "auswahl", frage: "This Cajun food is ___ spicy for me. I can't eat it.", optionen: ["too", "enough", "such", "very much"], richtig: 0, regel: 4,
      erklaerung: "too = zu (sehr). Es ist zu scharf, deshalb kann ich es nicht essen." }
  ],
  spickzettel: [
    { titel: "Conditional 1 (möglich)", punkte: ["if + simple present, will + Infinitiv", "If it rains, we'll stay at home.", "Kein will im if-Satz!"] },
    { titel: "Conditional 2 (vorgestellt)", punkte: ["if + simple past, would + Infinitiv", "If I had time, I would help you.", "If I were you …"] },
    { titel: "Conditional 3 (Vergangenheit)", punkte: ["if + had + 3. Form, would have + 3. Form", "If she had studied, she would have passed."] },
    { titel: "Komma & adverbs of degree", punkte: ["if-Satz vorne → Komma", "too = zu · so … that = so …, dass · adj + enough = genug"] }
  ]
});
