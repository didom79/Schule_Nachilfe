/* Englisch – Klassenarbeit Unit 2 „U.S.A. – the 1960s“ (Termin 11.01.2027).
 * Aufbau nach der Concept Map des Lehrers (Klasse 8E): 1 Mediation, 2 Grammar, 3 Creative Writing.
 * Grundlage: Unterlagen vom Lehrer (Concept Map, Mindmap „The American Dream“, Rosa Parks, Malcolm X,
 * Spannungsbogen Coming-of-age story, Arbeitsblätter if-clauses von levrai.de, Adjectives describing atmosphere).
 * Grammatik: eigene Übungssätze im Stil der Lehrer-Blätter (nicht abgeschrieben).
 * Mediationstexte und die Busfahrt-Geschichte sind selbst ausgedacht und als „ergänzt“ gekennzeichnet.
 * Muss NACH content/bauplaene.js geladen werden (hängt Baupläne an).
 */

/* ---------- 2 Grammar ---------- */

addTest({
  id: "englisch-u2-if3",
  fach: "englisch",
  kapitel: "e-2",
  art: "klassenarbeit",
  titel: "If-Sätze Typ 3: Es ist zu spät!",
  beschreibung: "Past perfect im if-Satz, would have + 3. Form im Hauptsatz. Sätze zu USA und Bürgerrechten.",
  quelle: "lehrer",
  quellenangabe: "eigene Sätze nach dem Arbeitsblatt If clauses type III",
  regeln: [
    {
      titel: "Typ 3: Vergangenheit, nicht mehr zu ändern",
      text: "Etwas ist <b>nicht passiert</b>, und jetzt ist es zu spät. Der if-Satz stellt sich vor, wie es hätte laufen können.",
      beispiele: ["<b>if</b> + past perfect (<b>had</b> + 3. Form) → <b>would have</b> + 3. Form", "If I <b>had learned</b>, I <b>would have passed</b>. (Hätte ich gelernt, hätte ich bestanden.)"]
    },
    {
      titel: "Verneinung",
      text: "Im if-Satz <b>hadn't</b> (had not), im Hauptsatz <b>wouldn't have</b> (would not have).",
      beispiele: ["If she <b>hadn't</b> stayed in her seat, nothing <b>would have</b> changed.", "If he had asked, I <b>wouldn't have</b> said no."]
    },
    {
      titel: "Nie would im if-Satz",
      text: "Das <b>would</b> gehört nur in den Hauptsatz. Steht der if-Satz vorne, kommt ein Komma.",
      beispiele: ["❌ If I would have known …", "✅ If I <b>had known</b>, I would have come."]
    },
    {
      titel: "Die 3. Form (past participle)",
      text: "Regelmäßig: Verb + <b>-ed</b> (asked, stayed). Unregelmäßige Verben musst du lernen.",
      beispiele: ["go – went – <b>gone</b> · give – gave – <b>given</b> · see – saw – <b>seen</b>", "be – was – <b>been</b> · hear – heard – <b>heard</b> · lose – lost – <b>lost</b> · write – wrote – <b>written</b>"]
    }
  ],
  fragen: [
    { typ: "eingabe", sprache: "en", frage: "If Rosa Parks ___ her seat, she wouldn't have been arrested. <i>(give up)</i>", antworten: ["had given up", "'d given up"], regel: 0,
      erklaerung: "if-Satz Typ 3 → past perfect: <b>had given up</b> (give – gave – given)." },
    { typ: "eingabe", sprache: "en", frage: "If Rosa Parks had given up her seat, the bus boycott ___ . <i>(not start)</i>", antworten: ["wouldn't have started", "would not have started"], regel: 1,
      erklaerung: "Hauptsatz verneint: <b>wouldn't have started</b>." },
    { typ: "eingabe", sprache: "en", frage: "If the people of Montgomery ___ the buses, the boycott wouldn't have worked. <i>(use)</i>", antworten: ["had used", "'d used"], regel: 0,
      erklaerung: "if-Satz → past perfect: <b>had used</b>." },
    { typ: "eingabe", sprache: "en", frage: "My great-grandfather ___ to America if he had had enough money. <i>(go)</i>", antworten: ["would have gone", "'d have gone"], regel: 0,
      erklaerung: "Hauptsatz → would have + 3. Form: <b>would have gone</b> (go – went – gone). „had had“ ist richtig: past perfect von have." },
    { typ: "eingabe", sprache: "en", frage: "If the ship ___ faster, we would have arrived earlier. <i>(be)</i>", antworten: ["had been", "'d been"], regel: 0,
      erklaerung: "if-Satz → <b>had been</b> (be – was – been)." },
    { typ: "eingabe", sprache: "en", frage: "If I ___ my papers, they wouldn't have let me in. <i>(lose)</i>", antworten: ["had lost", "'d lost"], regel: 0,
      erklaerung: "if-Satz → <b>had lost</b> (lose – lost – lost)." },
    { typ: "eingabe", sprache: "en", frage: "If Jake ___ to New Orleans in February, he would have seen Mardi Gras. <i>(travel)</i>", antworten: ["had travelled", "had traveled", "'d travelled", "'d traveled"], regel: 0,
      erklaerung: "<b>had travelled</b> (BE) oder <b>had traveled</b> (AE), beides richtig." },
    { typ: "eingabe", sprache: "en", frage: "We ___ the brass band if we had stayed longer. <i>(hear)</i>", antworten: ["would have heard", "'d have heard"], regel: 0,
      erklaerung: "Hauptsatz → <b>would have heard</b> (hear – heard – heard)." },
    { typ: "eingabe", sprache: "en", frage: "If you ___ me, I would have helped you. <i>(ask)</i>", antworten: ["had asked", "'d asked"], regel: 0,
      erklaerung: "if-Satz → <b>had asked</b>." },
    { typ: "eingabe", sprache: "en", frage: "If she ___ so scared, she would have spoken out. <i>(not be)</i>", antworten: ["hadn't been", "had not been"], regel: 1,
      erklaerung: "Verneinung im if-Satz: <b>hadn't been</b>." },
    { typ: "auswahl", frage: "If I had learned, I ___ the test.", optionen: ["would have passed", "would pass", "had passed", "will pass"], richtig: 0, regel: 0,
      erklaerung: "Typ 3: if + had learned → <b>would have passed</b>." },
    { typ: "auswahl", frage: "___ you have stood up for your rights if you had lived in 1955?", optionen: ["Would", "Will", "Did", "Had"], richtig: 0, regel: 0,
      erklaerung: "Frage im Hauptsatz: <b>Would</b> you have stood up …?" },
    { typ: "wahrfalsch", frage: "Der Satz „If I would have known, I would have come.“ ist richtig.", richtig: false, regel: 2,
      erklaerung: "Falsch! Kein would im if-Satz: If I <b>had known</b>, I would have come." },
    { typ: "eingabe", sprache: "en", frage: "Wie heißt die 3. Form (past participle) von <b>write</b>?", antworten: ["written"], regel: 3,
      erklaerung: "write – wrote – <b>written</b>." },
    { typ: "eingabe", sprache: "en", frage: "Wie heißt die 3. Form (past participle) von <b>catch</b>?", antworten: ["caught"], regel: 3,
      erklaerung: "catch – caught – <b>caught</b>." }
  ],
  spickzettel: [
    { titel: "Typ 3 bauen", punkte: ["if + <b>had</b> + 3. Form, <b>would have</b> + 3. Form", "If I had learned, I would have passed."] },
    { titel: "Verneinen", punkte: ["hadn't + 3. Form", "wouldn't have + 3. Form"] },
    { titel: "Achtung", punkte: ["Nie would im if-Satz", "if-Satz vorne → Komma", "had had = past perfect von have"] },
    { titel: "Unregelmäßig", punkte: ["go – went – gone", "give – gave – given", "be – was – been", "lose – lost – lost", "hear – heard – heard"] }
  ]
});

addTest({
  id: "englisch-u2-if-mix",
  fach: "englisch",
  kapitel: "e-2",
  art: "klassenarbeit",
  titel: "If-Sätze Typ 1, 2, 3 gemischt",
  beschreibung: "Welcher Typ passt? Wie im Lehrer-Test: Typ erkennen und richtig bilden.",
  quelle: "lehrer",
  quellenangabe: "eigene Sätze nach dem Test If clauses type I, II, III",
  regeln: [
    {
      titel: "Typ 1: möglich, wahrscheinlich",
      text: "<b>if</b> + simple present → <b>will</b> + Infinitiv.",
      beispiele: ["If it rains, I will stay home."]
    },
    {
      titel: "Typ 2: unwahrscheinlich, nur vorgestellt",
      text: "<b>if</b> + simple past → <b>would</b> + Infinitiv.",
      beispiele: ["If I were rich, I would travel.", "Bei be oft <b>were</b> für alle Personen."]
    },
    {
      titel: "Typ 3: Vergangenheit, zu spät",
      text: "<b>if</b> + past perfect (had + 3. Form) → <b>would have</b> + 3. Form.",
      beispiele: ["If I had learned, I would have passed."]
    },
    {
      titel: "Trick: Schau auf den anderen Satzteil",
      text: "Steht im Hauptsatz <b>will</b> → if-Satz im Präsens. <b>would</b> → if-Satz im simple past. <b>would have</b> → if-Satz mit had + 3. Form."
    }
  ],
  fragen: [
    { typ: "auswahl", frage: "If it rains tomorrow, the parade ___ cancelled.", optionen: ["will be", "would be", "would have been", "is"], richtig: 0, regel: 0,
      erklaerung: "if + simple present (rains) → Typ 1: <b>will be</b>." },
    { typ: "auswahl", frage: "If I were rich, I ___ to New Orleans.", optionen: ["would travel", "will travel", "would have travelled", "travelled"], richtig: 0, regel: 1,
      erklaerung: "if + simple past (were) → Typ 2: <b>would travel</b>." },
    { typ: "eingabe", sprache: "en", frage: "If you visit New Orleans, you ___ jazz everywhere. <i>(hear)</i>", antworten: ["will hear", "'ll hear"], regel: 0,
      erklaerung: "if + simple present (visit) → Typ 1: <b>will hear</b>." },
    { typ: "eingabe", sprache: "en", frage: "If I ___ in 1776, I would have heard about the Declaration of Independence. <i>(live)</i>", antworten: ["had lived", "'d lived"], regel: 2,
      erklaerung: "Hauptsatz would have heard → Typ 3: <b>had lived</b>." },
    { typ: "auswahl", frage: "If you lived in the USA, what ___ you ___ for Thanksgiving?", optionen: ["would … eat", "will … eat", "would … have eaten", "did … eat"], richtig: 0, regel: 1,
      erklaerung: "if + simple past (lived) → Typ 2: what <b>would</b> you <b>eat</b>?" },
    { typ: "auswahl", frage: "Welcher Typ? <i>„If the hurricane comes, we will leave the city.“</i>", optionen: ["Typ 1", "Typ 2", "Typ 3"], richtig: 0, regel: 0,
      erklaerung: "comes + will leave = <b>Typ 1</b>: Es kann wirklich passieren." },
    { typ: "auswahl", frage: "Welcher Typ? <i>„If they had built stronger walls, the flood wouldn't have destroyed so many homes.“</i>", optionen: ["Typ 1", "Typ 2", "Typ 3"], richtig: 2, regel: 2,
      erklaerung: "had built + wouldn't have destroyed = <b>Typ 3</b>: Die Flut ist schon passiert." },
    { typ: "auswahl", frage: "Welcher Typ? <i>„If I had a time machine, I would visit Martin Luther King.“</i>", optionen: ["Typ 1", "Typ 2", "Typ 3"], richtig: 1, regel: 1,
      erklaerung: "had + would visit = <b>Typ 2</b>: nur vorgestellt." },
    { typ: "auswahl", frage: "Welcher Typ bedeutet: Etwas ist <b>wahrscheinlich</b> oder gut möglich?", optionen: ["Typ 1", "Typ 2", "Typ 3"], richtig: 0, regel: 0,
      erklaerung: "<b>Typ 1</b> = wahrscheinlich. Typ 2 = unwahrscheinlich. Typ 3 = in der Vergangenheit, nicht mehr möglich." },
    { typ: "eingabe", sprache: "en", frage: "Many people ___ happier if they had had the same rights in the 1950s. <i>(be)</i>", antworten: ["would have been", "'d have been"], regel: 2,
      erklaerung: "if + had had → Typ 3: <b>would have been</b>." },
    { typ: "auswahl", frage: "If the streetcar ___ late, we will walk.", optionen: ["is", "was", "were", "had been"], richtig: 0, regel: 3,
      erklaerung: "Hauptsatz will walk → Typ 1 → if-Satz im simple present: <b>is</b>." },
    { typ: "eingabe", sprache: "en", frage: "If I ___ wings, I would fly to America. <i>(have)</i>", antworten: ["had"], regel: 1,
      erklaerung: "would fly → Typ 2 → if + simple past: <b>had</b>." },
    { typ: "auswahl", frage: "She would call you if she ___ your number.", optionen: ["knew", "knows", "had known", "will know"], richtig: 0, regel: 3,
      erklaerung: "would call → Typ 2 → simple past: <b>knew</b>." },
    { typ: "wahrfalsch", frage: "Im if-Satz von Typ 2 steht <b>would</b>.", richtig: false, regel: 1,
      erklaerung: "Falsch! would steht im Hauptsatz. Im if-Satz steht das simple past." }
  ],
  spickzettel: [
    { titel: "Typ 1 – wahrscheinlich", punkte: ["if + Präsens, will + Infinitiv", "If it rains, I will stay home."] },
    { titel: "Typ 2 – unwahrscheinlich", punkte: ["if + simple past, would + Infinitiv", "If I were rich, I would travel."] },
    { titel: "Typ 3 – zu spät", punkte: ["if + had + 3. Form, would have + 3. Form", "If I had learned, I would have passed."] },
    { titel: "Trick", punkte: ["will ↔ Präsens", "would ↔ simple past", "would have ↔ had + 3. Form"] }
  ]
});

addTest({
  id: "englisch-u2-gerund",
  fach: "englisch",
  kapitel: "e-2",
  art: "klassenarbeit",
  titel: "Gerund oder to-infinitive?",
  beschreibung: "-ing nach enjoy, avoid, mind, finish, look forward to · to nach want, decide, promise, agree, offer.",
  quelle: "lehrer",
  quellenangabe: "Verben aus der Concept Map, eigene Sätze",
  regeln: [
    {
      titel: "-ing (gerund) nach diesen Verben",
      text: "<b>enjoy, avoid, mind, finish, look forward to</b> + Verb mit <b>-ing</b>.",
      beispiele: ["I enjoy <b>listening</b> to jazz.", "I'm looking forward <b>to seeing</b> you. (to ist hier eine Präposition!)"]
    },
    {
      titel: "to + Infinitiv nach diesen Verben",
      text: "<b>want, decide, promise, agree, offer</b> + <b>to</b> + Grundform.",
      beispiele: ["We decided <b>to go</b> to New Orleans.", "She promised <b>to help</b> me."]
    },
    {
      titel: "Schreibweise bei -ing",
      text: "Stummes -e fällt weg: write → <b>writing</b>, drive → <b>driving</b>. Kurzer Vokal + ein Konsonant: Konsonant verdoppeln: get → <b>getting</b>, stop → <b>stopping</b>."
    }
  ],
  fragen: [
    { typ: "eingabe", sprache: "en", frage: "I enjoy ___ to jazz. <i>(listen)</i>", antworten: ["listening"], regel: 0, erklaerung: "enjoy + -ing: <b>listening</b>." },
    { typ: "eingabe", sprache: "en", frage: "We decided ___ to New Orleans. <i>(go)</i>", antworten: ["to go"], regel: 1, erklaerung: "decide + to: <b>to go</b>." },
    { typ: "eingabe", sprache: "en", frage: "Do you mind ___ the window? <i>(open)</i>", antworten: ["opening"], regel: 0, erklaerung: "mind + -ing: <b>opening</b>." },
    { typ: "eingabe", sprache: "en", frage: "She promised ___ me with my summary. <i>(help)</i>", antworten: ["to help"], regel: 1, erklaerung: "promise + to: <b>to help</b>." },
    { typ: "eingabe", sprache: "en", frage: "I'm looking forward to ___ you in America. <i>(see)</i>", antworten: ["seeing"], regel: 0, erklaerung: "look forward to + -ing: <b>seeing</b>. Das to ist eine Präposition." },
    { typ: "eingabe", sprache: "en", frage: "Martin wants ___ a real alligator. <i>(see)</i>", antworten: ["to see"], regel: 1, erklaerung: "want + to: <b>to see</b>." },
    { typ: "eingabe", sprache: "en", frage: "In 1955 many Black people avoided ___ the bus. <i>(take)</i>", antworten: ["taking"], regel: 0, erklaerung: "avoid + -ing: <b>taking</b> (stummes e fällt weg)." },
    { typ: "eingabe", sprache: "en", frage: "Have you finished ___ your story? <i>(write)</i>", antworten: ["writing"], regel: 2, erklaerung: "finish + -ing: <b>writing</b> (ohne e, nur ein t)." },
    { typ: "eingabe", sprache: "en", frage: "My uncle offered ___ us to the airport. <i>(drive)</i>", antworten: ["to drive"], regel: 1, erklaerung: "offer + to: <b>to drive</b>." },
    { typ: "eingabe", sprache: "en", frage: "We all agreed ___ the boycott. <i>(support)</i>", antworten: ["to support"], regel: 1, erklaerung: "agree + to: <b>to support</b>." },
    { typ: "auswahl", frage: "Many people enjoyed ___ to Martin Luther King's speeches.", optionen: ["listening", "to listen", "listen", "listened"], richtig: 0, regel: 0, erklaerung: "enjoy + -ing: <b>listening</b>." },
    { typ: "auswahl", frage: "Welches Verb steht mit <b>to + Infinitiv</b>?", optionen: ["decide", "enjoy", "avoid", "finish"], richtig: 0, regel: 1, erklaerung: "<b>decide</b> to do. Die anderen drei brauchen -ing." },
    { typ: "auswahl", frage: "Welches Verb steht mit <b>-ing</b>?", optionen: ["mind", "want", "promise", "offer"], richtig: 0, regel: 0, erklaerung: "<b>mind</b> doing. Die anderen drei brauchen to." },
    { typ: "wahrfalsch", frage: "Der Satz „I look forward to meet you.“ ist richtig.", richtig: false, regel: 0, erklaerung: "Falsch! look forward to + -ing: I look forward to <b>meeting</b> you." },
    { typ: "eingabe", sprache: "en", frage: "Rosa Parks didn't want ___ up her seat. <i>(give)</i>", antworten: ["to give"], regel: 1, erklaerung: "want + to: <b>to give</b>." }
  ],
  spickzettel: [
    { titel: "-ing nach …", punkte: ["enjoy", "avoid", "mind", "finish", "look forward to"] },
    { titel: "to + Infinitiv nach …", punkte: ["want", "decide", "promise", "agree", "offer"] },
    { titel: "Merksatz", punkte: ["„Ich <b>genieße</b>, <b>vermeide</b>, <b>freue mich</b> … → -ing“", "„Ich <b>will</b>, <b>entscheide</b>, <b>verspreche</b> … → to“"] }
  ]
});

/* ---------- Wissen: American Dream und Bürgerrechte ---------- */

addTest({
  id: "englisch-u2-wissen",
  fach: "englisch",
  kapitel: "e-2",
  art: "klassenarbeit",
  titel: "USA: American Dream und Civil Rights",
  beschreibung: "Jahreszahlen, Personen und Begriffe von 1776 bis 1968, wie auf der Concept Map.",
  quelle: "lehrer",
  quellenangabe: "Concept Map, Mindmap American Dream, Texte Rosa Parks und Malcolm X",
  regeln: [
    { titel: "Zeitleiste", text: "<b>1776</b> Declaration of Independence · bis <b>1865</b> Sklaverei (13th Amendment) · <b>1877–1960s</b> Jim Crow laws · <b>1896</b> „separate but equal“ · <b>1955</b> Rosa Parks · <b>1950s–60s</b> Civil Rights Movement · <b>1963</b> „I have a dream“ · <b>1964</b> Civil Rights Act · <b>1968</b> Martin Luther King getötet." },
    { titel: "The American Dream", text: "Freedom, equality, success, new land. <b>Melting pot</b> (USA: Einwanderer werden ganz amerikanisch) oder <b>salad bowl</b> (UK: Kulturen bleiben nebeneinander). <b>From rags to riches</b>: durch harte Arbeit reich werden. <b>Manifest Destiny</b> (1845): die Idee, ganz Nordamerika einnehmen zu dürfen." },
    { titel: "Personen", text: "<b>Rosa Parks</b> (Busboykott Montgomery 1955) · <b>Martin Luther King Jr.</b> (gewaltfreier Protest, „I have a dream“) · <b>Malcolm X</b> (Muslim minister und Menschenrechtler, 1925–1965) · <b>Thomas Jefferson</b> (schrieb die Declaration of Independence)." }
  ],
  fragen: [
    { typ: "auswahl", frage: "When was the <b>Declaration of Independence</b>?", optionen: ["4 July 1776", "4 July 1865", "1 December 1955", "28 August 1963"], richtig: 0, regel: 0,
      erklaerung: "Die Unabhängigkeitserklärung ist vom <b>4. Juli 1776</b>." },
    { typ: "auswahl", frage: "„All men are created equal“ – which rights does the Declaration name?", optionen: ["Life, liberty and the pursuit of happiness", "Liberté, égalité, fraternité", "Einigkeit und Recht und Freiheit", "Peace, money and land"], richtig: 0, regel: 1,
      erklaerung: "<b>Life, liberty and the pursuit of happiness</b>. Frankreich: liberté, égalité, fraternité. Deutschland: Einigkeit und Recht und Freiheit." },
    { typ: "auswahl", frage: "Who wrote the Declaration of Independence?", optionen: ["Thomas Jefferson", "Martin Luther King Jr.", "Malcolm X", "Abraham Lincoln"], richtig: 0, regel: 2,
      erklaerung: "<b>Thomas Jefferson</b>." },
    { typ: "eingabe", sprache: "en", frage: "Slavery ended in the year ___ (13th Amendment).", antworten: ["1865"], regel: 0,
      erklaerung: "Bis <b>1865</b>: Afrikaner wurden nach Amerika gebracht und zur Arbeit gezwungen, vor allem im Süden. Das 13th Amendment beendete die Sklaverei." },
    { typ: "auswahl", frage: "What were the <b>Jim Crow laws</b>?", optionen: ["Laws in the South that kept Black people separate and poor", "Laws that ended slavery", "Laws that gave everyone the right to vote", "Laws about immigrants at Ellis Island"], richtig: 0, regel: 0,
      erklaerung: "1877–1960s: <b>frei, aber nicht gleich</b>. Gesetze im Süden hielten Schwarze getrennt und arm, oft ohne Wahlrecht." },
    { typ: "auswahl", frage: "„Separate but equal“ (1896) means …", optionen: ["segregation: separate schools, buses, restaurants and water fountains", "everybody sits together on the bus", "Black and White people get the same jobs", "immigrants keep their language"], richtig: 0, regel: 0,
      erklaerung: "<b>Segregation</b>: getrennte Schulen, Busse, Restaurants, Trinkbrunnen („Whites only“)." },
    { typ: "auswahl", frage: "What did Rosa Parks do in 1955?", optionen: ["She refused to give up her bus seat to a white man.", "She gave the speech „I have a dream“.", "She wrote the Declaration of Independence.", "She won the Nobel Peace Prize."], richtig: 0, regel: 2,
      erklaerung: "Sie blieb sitzen, wurde <b>verhaftet</b> und musste eine Strafe zahlen. Das löste den Busboykott aus." },
    { typ: "auswahl", frage: "In which city did this happen?", optionen: ["Montgomery", "New Orleans", "New York", "Washington"], richtig: 0, regel: 2,
      erklaerung: "In <b>Montgomery</b> (Alabama), dort war Rosa Parks auch aufgewachsen." },
    { typ: "eingabe", sprache: "en", frage: "The Montgomery Bus Boycott lasted ___ days.", antworten: ["381"], regel: 0,
      erklaerung: "<b>381 Tage</b>. Rund 40 000 Menschen fuhren nicht mehr Bus, bis die Trennung in den Bussen aufgehoben wurde." },
    { typ: "wahrfalsch", frage: "Rosa Parks said she didn't give up her seat because she was physically tired.", richtig: false, regel: 2,
      erklaerung: "Falsch! Sie war nicht körperlich müde, sondern „<b>tired of giving in</b>“ – sie hatte es satt, nachzugeben." },
    { typ: "auswahl", frage: "The Civil Rights Movement (1950s–60s) used …", optionen: ["peaceful protest: boycotts, sit-ins, marches", "weapons and violence", "only letters to the president", "strikes in factories in the North"], richtig: 0, regel: 0,
      erklaerung: "<b>Friedlicher Protest</b>: Boykotte, Sit-ins, Märsche. Ergebnis u. a. der <b>Civil Rights Act 1964</b>." },
    { typ: "auswahl", frage: "Martin Luther King Jr. gave his speech „I have a dream“ in …", optionen: ["1963, at the March on Washington", "1955, in Montgomery", "1968, in New York", "1776, in Philadelphia"], richtig: 0, regel: 2,
      erklaerung: "<b>1963</b>, March on Washington. 1964 bekam er den Friedensnobelpreis, 1968 wurde er getötet." },
    { typ: "auswahl", frage: "What was Malcolm X's name when he was born?", optionen: ["Malcolm Little", "Malcolm King", "Malcolm Parks", "Malcolm Shabazz"], richtig: 0, regel: 2,
      erklaerung: "Er wurde 1925 in Omaha, Nebraska, als <b>Malcolm Little</b> geboren. Seine Frau hieß Betty Shabazz." },
    { typ: "wahrfalsch", frage: "Malcolm X's father was killed when Malcolm was six years old.", richtig: true, regel: 2,
      erklaerung: "Richtig. Sein Vater, ein Baptistenprediger und Bürgerrechtler, wurde getötet, als Malcolm sechs war. Er starb selbst 1965 in New York City." },
    { typ: "auswahl", frage: "<b>Melting pot</b> means …", optionen: ["immigrants give up their culture and become totally American", "immigrants keep their traditions and language", "everybody must leave the country", "only Native Americans live there"], richtig: 0, regel: 1,
      erklaerung: "Melting pot (USA) = alles verschmilzt. <b>Salad bowl</b> (UK) = Kulturen bleiben nebeneinander, wie Zutaten im Salat." },
    { typ: "auswahl", frage: "„From rags to riches“ is the idea that …", optionen: ["everyone can be successful through hard work", "rich people must give money to the poor", "immigrants should go home", "clothes are expensive in America"], richtig: 0, regel: 1,
      erklaerung: "Vom Tellerwäscher zum Millionär: durch <b>harte Arbeit</b> erfolgreich werden. Problem: „liberty and justice for all“ galt lange nicht für alle." },
    { typ: "auswahl", frage: "<b>Manifest Destiny</b> (1845) was the idea that …", optionen: ["the USA had a God-given right to take over North America", "slavery should end", "everybody should get the right to vote", "the USA should leave Europe alone"], richtig: 0, regel: 1,
      erklaerung: "Die USA wuchsen sehr schnell. Problem: <b>Native Americans</b> wurden vertrieben." },
    { typ: "auswahl", frage: "A <b>coming-of-age story</b> is about …", optionen: ["a young character who grows up through a conflict", "the history of a city", "a scientific discovery", "a holiday trip without problems"], richtig: 0, regel: 1,
      erklaerung: "Junge Figur → Konflikt → Wendepunkt → <b>Veränderung</b> (sie ist erwachsener geworden). Erzählt mit „I“, Gedanken und Gefühlen." }
  ],
  spickzettel: [
    { titel: "Zeitleiste", punkte: ["1776 Declaration of Independence (4 July, Thomas Jefferson)", "bis 1865 Sklaverei → 13th Amendment", "1877–1960s Jim Crow laws", "1896 „separate but equal“ (segregation)", "1955 Rosa Parks → Montgomery Bus Boycott (381 days)", "1963 „I have a dream“, March on Washington", "1964 Civil Rights Act · MLK Nobel Peace Prize", "1965 Malcolm X getötet · 1968 MLK getötet"] },
    { titel: "American Dream", punkte: ["freedom · equality · success · new land", "melting pot (USA) ↔ salad bowl (UK)", "from rags to riches", "Manifest Destiny 1845 → Native Americans vertrieben"] },
    { titel: "Wörter", punkte: ["segregation – Trennung", "civil rights – Bürgerrechte", "boycott – Boykott", "discrimination against – Diskriminierung von", "to stand up for – sich einsetzen für", "prejudice – Vorurteil"] }
  ]
});

/* ---------- 1 Mediation: Schritt 1 = wichtige Infos auswählen ---------- */

var MEDIATION_REGELN = [
  { titel: "Wer will was wissen?", text: "Lies zuerst die Frage der Person. Nur die Infos, die sie <b>dafür braucht</b>, kommen in deinen Text." },
  { titel: "Nicht Wort für Wort", text: "Du übersetzt nicht. Du gibst den <b>Inhalt</b> in einfachem Englisch wieder." },
  { titel: "Deutsche Dinge erklären", text: "Was es in den USA nicht gibt, erklärst du kurz: <i>Gymnasium = a type of secondary school</i>." },
  { titel: "Textsorte", text: "E-Mail oder Nachricht: passende <b>Anrede</b> (Hi Jake, / Dear …,) und <b>Schluss</b> (Best wishes, / See you soon,)." }
];

addTest({
  id: "englisch-u2-med1",
  fach: "englisch",
  kapitel: "e-2",
  art: "uebung",
  vorlesen: false,
  titel: "Mediation 1: Infos über deine Schule",
  beschreibung: "Welche Infos braucht Jake? Erst auswählen, dann schreiben.",
  quelle: "ergaenzt",
  regeln: MEDIATION_REGELN,
  fragen: [
    { typ: "wahrfalsch", sprache: "de", frage: "Jake will wissen, wie lang ein Schultag ist. Gehört „Unterricht von 7:55 bis 13:20 Uhr, an zwei Tagen bis 15:30 Uhr“ in deine E-Mail?", richtig: true, regel: 0,
      erklaerung: "Ja, genau danach fragt Jake." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Die Schule wurde 1912 gegründet“ in deine E-Mail?", richtig: false, regel: 0,
      erklaerung: "Nein. Danach hat Jake nicht gefragt." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehören die AGs (Robotik, Schulband, Basketball) in deine E-Mail?", richtig: true, regel: 0,
      erklaerung: "Ja. Jake fragt, was man nach dem Unterricht machen kann." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Der Förderverein sucht neue Mitglieder“ in deine E-Mail?", richtig: false, regel: 0,
      erklaerung: "Nein, das ist für Jakes Projekt unwichtig." },
    { typ: "auswahl", sprache: "de", frage: "Wie erklärst du „Gymnasium“ am besten?", optionen: ["a type of secondary school that prepares you for university", "a gym where you do sport", "Gymnasium (ohne Erklärung)", "a school for very young children"], richtig: 0, regel: 2,
      erklaerung: "Vorsicht, falscher Freund: <i>gym</i> ist eine Turnhalle! Gymnasium = <b>a type of secondary school</b>." },
    { typ: "auswahl", sprache: "de", frage: "Wie beginnst du die E-Mail an Jake?", optionen: ["Hi Jake,", "Sehr geehrter Jake,", "Dear Sir or Madam,", "Hello everybody!"], richtig: 0, regel: 3,
      erklaerung: "Jake ist ein Freund: <b>Hi Jake,</b> passt. Dear Sir or Madam ist für Fremde." }
  ],
  spickzettel: [
    { titel: "Mediation in 4 Schritten", punkte: ["Wer fragt was? Warum?", "Nur wichtige Infos markieren", "Deutsche Dinge erklären", "Anrede + Schluss, eigene einfache Sätze"] }
  ]
});

addTest({
  id: "englisch-u2-med2",
  fach: "englisch",
  kapitel: "e-2",
  art: "uebung",
  vorlesen: false,
  titel: "Mediation 2: Ausstellung über Rosa Parks",
  beschreibung: "Maya fragt nach Öffnungszeiten, Preis und Englisch. Was gehört in deine Nachricht?",
  quelle: "ergaenzt",
  regeln: MEDIATION_REGELN,
  fragen: [
    { typ: "wahrfalsch", sprache: "de", frage: "Maya will am Montag hin. Gehört „montags geschlossen“ in deine Nachricht?", richtig: true, regel: 0,
      erklaerung: "Ja, sehr wichtig: Am Montag geht es nicht." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Schüler 4 €, donnerstags für alle unter 18 frei“ in deine Nachricht?", richtig: true, regel: 0,
      erklaerung: "Ja. Maya fragt, ob es teuer ist, und ihr seid beide unter 18." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Workshops für Schulklassen nur nach Anmeldung“ in deine Nachricht?", richtig: false, regel: 0,
      erklaerung: "Nein, ihr kommt nicht als Schulklasse." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Audioguide auf Deutsch und Englisch“ in deine Nachricht?", richtig: true, regel: 0,
      erklaerung: "Ja. Maya fragt, ob es etwas auf Englisch gibt." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Im Café gibt es selbst gebackenen Kuchen“ in deine Nachricht?", richtig: false, regel: 0,
      erklaerung: "Nein, danach hat Maya nicht gefragt." },
    { typ: "auswahl", sprache: "de", frage: "Wie sagst du „montags geschlossen“ auf Englisch?", optionen: ["It's closed on Mondays.", "It's closing Monday.", "Monday is close.", "It has closed on Monday."], richtig: 0, regel: 1,
      erklaerung: "<b>It's closed on Mondays.</b> Einfach und klar." }
  ],
  spickzettel: [
    { titel: "Nützliche Sätze", punkte: ["It's open from … to … .", "It's closed on Mondays.", "Tickets cost … for students.", "Entry is free for under-18s on Thursdays.", "There's an audio guide in English."] }
  ]
});

addTest({
  id: "englisch-u2-med3",
  fach: "englisch",
  kapitel: "e-2",
  art: "uebung",
  vorlesen: false,
  titel: "Mediation 3: Gleichheit im Grundgesetz",
  beschreibung: "Ethan schreibt ein Referat über Gleichheit. Was braucht er aus dem deutschen Text?",
  quelle: "ergaenzt",
  regeln: MEDIATION_REGELN,
  fragen: [
    { typ: "wahrfalsch", sprache: "de", frage: "Ethan fragt, ob Deutschland einen Text wie die Declaration of Independence hat. Gehört „Grundgesetz von 1949“ in deine E-Mail?", richtig: true, regel: 0,
      erklaerung: "Ja, das ist die Antwort auf seine Frage." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Alle Menschen sind vor dem Gesetz gleich“ (Artikel 3) in deine E-Mail?", richtig: true, regel: 0,
      erklaerung: "Ja, das passt genau zu „all men are created equal“." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Man kann das Grundgesetz kostenlos bestellen“ in deine E-Mail?", richtig: false, regel: 0,
      erklaerung: "Nein, das braucht Ethan für sein Referat nicht." },
    { typ: "wahrfalsch", sprache: "de", frage: "Gehört „Der Bundestag sitzt im Reichstagsgebäude in Berlin“ in deine E-Mail?", richtig: false, regel: 0,
      erklaerung: "Nein, das hat mit seiner Frage nichts zu tun." },
    { typ: "auswahl", sprache: "de", frage: "Wie erklärst du „Grundgesetz“?", optionen: ["Germany's constitution, the most important law", "the ground of a house", "a law about land", "Grundgesetz (ohne Erklärung)"], richtig: 0, regel: 2,
      erklaerung: "Grundgesetz = <b>Germany's constitution</b> (Verfassung). Nicht wörtlich übersetzen!" },
    { typ: "auswahl", sprache: "de", frage: "Wie endest du deine E-Mail an Ethan?", optionen: ["Good luck with your presentation! Best wishes, …", "Mit freundlichen Grüßen", "Yours faithfully, Sir", "Bye bye forever"], richtig: 0, regel: 3,
      erklaerung: "Freundlicher Schluss mit Bezug zu seinem Referat: <b>Good luck … Best wishes,</b>" }
  ],
  spickzettel: [
    { titel: "Nützliche Sätze", punkte: ["Germany has a constitution, the „Grundgesetz“ (Basic Law), from 1949.", "Article 3 says that all people are equal before the law.", "Nobody may be treated worse because of …"] }
  ]
});

/* ---------- Baupläne: Mediation und Creative Writing ---------- */

var MEDIATION_SCHRITTE = [
  { titel: "Situation klären", text: "<b>Wer</b> braucht die Infos? <b>Warum?</b> Welche <b>Textsorte</b> (E-Mail, Nachricht)?" },
  { titel: "Wichtiges markieren", text: "Den deutschen Text lesen und nur markieren, was die Person wissen will. Den Rest weglassen." },
  { titel: "Deutsche Dinge erklären", text: "Was es in den USA nicht gibt, kurz erklären: <i>Gymnasium = a type of secondary school</i>." },
  { titel: "Schreiben", text: "Anrede, dann die Infos in eigenen, einfachen Sätzen (<b>nicht Wort für Wort!</b>), dann Schluss mit Gruß." }
];
var MEDIATION_CHECKLISTE = [
  "Ich weiß, wer die Infos braucht und warum.",
  "Ich habe nur die wichtigen Infos genommen.",
  "Ich habe nicht Wort für Wort übersetzt.",
  "Deutsche Begriffe habe ich auf Englisch erklärt.",
  "Ich habe die richtige Textsorte (E-Mail/Nachricht) mit Anrede und Schluss.",
  "Zahlen, Zeiten und Preise stimmen.",
  "Ich habe meinen Text auf Rechtschreibung geprüft."
];

window.BAUPLAENE.push(
  {
    id: "bp-en-mediation-1", fach: "englisch", kapitel: "e-2", quelle: "ergaenzt", sprache: "en",
    titel: "Mediation 1: Your school in Germany",
    ziel: "Deinem amerikanischen Freund Jake auf Englisch die wichtigen Infos über deine Schule geben.",
    uebung: "englisch-u2-med1",
    aufgabe: "<p>Your American friend Jake from New Orleans writes: <i>„My class is doing a project about schools in other countries. What is your school like? How long is a school day, and what can you do after lessons?“</i></p>" +
      "<p>Read the text from your school's website and write Jake an e-mail (about 80–100 words).</p>",
    material: { titel: "Von der Schul-Website (ausgedacht)", text:
      "<p><b>Herzlich willkommen am Gymnasium am Rhein!</b> Unsere Schule wurde 1912 gegründet und ist ein Gymnasium mit rund 900 Schülerinnen und Schülern von Klasse 5 bis 13.</p>" +
      "<p>Der Unterricht beginnt um 7:55 Uhr und endet meistens um 13:20 Uhr. An zwei Tagen in der Woche haben die Klassen 8 bis 10 Nachmittagsunterricht bis 15:30 Uhr. In der Mittagspause kann man in der Mensa warm essen.</p>" +
      "<p>Nach dem Unterricht gibt es viele AGs: Robotik, Schulband, Basketball und eine Theater-AG. Außerdem gibt es eine Hausaufgabenbetreuung.</p>" +
      "<p>Der nächste Elternsprechtag ist am 3. Februar. Unser Förderverein sucht neue Mitglieder!</p>" },
    schritte: MEDIATION_SCHRITTE,
    hilfen: [
      { titel: "Nützliche Wendungen", punkte: ["Thanks for your e-mail!", "My school is a „Gymnasium“ – a type of secondary school.", "Lessons start at … and usually finish at … .", "Twice a week we have lessons in the afternoon.", "After school you can join clubs, for example …", "There's a canteen where you can have a hot lunch.", "Hope this helps with your project!"] }
    ],
    schreiben: { woerter: 100, platzhalter: "Hi Jake, …" },
    muster: "<p>Hi Jake,</p><p>thanks for your e-mail! My school is a „Gymnasium“ – that's a type of secondary school that prepares you for university. About 900 students go there.</p>" +
      "<p>A school day usually starts at 7:55 and finishes at 13:20 (1:20 pm). Twice a week we have afternoon lessons until 3:30 pm. At lunchtime you can get a hot meal in the canteen.</p>" +
      "<p>After lessons you can join a club, for example robotics, the school band, basketball or drama. There's also help with homework.</p>" +
      "<p>Hope this helps with your project! Tell me about your school in New Orleans, too.</p><p>Best wishes,<br>Yahya</p>",
    musterHinweis: "Weggelassen: Gründungsjahr, Elternsprechtag, Förderverein. Danach hat Jake nicht gefragt.",
    checkliste: MEDIATION_CHECKLISTE
  },
  {
    id: "bp-en-mediation-2", fach: "englisch", kapitel: "e-2", quelle: "ergaenzt", sprache: "en",
    titel: "Mediation 2: A Rosa Parks exhibition",
    ziel: "Deiner amerikanischen Gastschülerin Maya die wichtigen Infos zu einer Ausstellung schicken.",
    uebung: "englisch-u2-med2",
    aufgabe: "<p>Maya (15) from Atlanta is staying with your family. She saw a poster and texts you: <i>„Can we go to the Rosa Parks exhibition on Monday? Is it expensive? Is there anything in English? I don't understand German well.“</i></p>" +
      "<p>Read the newspaper article and answer Maya in a text message (about 60–80 words).</p>",
    material: { titel: "Aus der Zeitung (ausgedachte Ausstellung)", text:
      "<p><b>„Sitzen bleiben für die Freiheit“ – Ausstellung über Rosa Parks</b></p>" +
      "<p>Vom 10. Januar bis 28. Februar zeigt das Stadtmuseum die Ausstellung über Rosa Parks und den Busboykott von Montgomery. Zu sehen sind Originalfotos aus den 1950er-Jahren und ein nachgebauter Bus, in den man sich setzen kann.</p>" +
      "<p>Geöffnet ist dienstags bis sonntags von 10 bis 18 Uhr, montags ist das Museum geschlossen. Der Eintritt kostet 8 Euro, für Schülerinnen und Schüler 4 Euro. Donnerstags ist der Eintritt für alle unter 18 Jahren frei.</p>" +
      "<p>Ein Audioguide ist auf Deutsch und Englisch erhältlich. Workshops für Schulklassen gibt es nur nach Anmeldung. Im Museumscafé gibt es selbst gebackenen Kuchen.</p>" },
    schritte: MEDIATION_SCHRITTE,
    hilfen: [
      { titel: "Nützliche Wendungen", punkte: ["Sorry, it's closed on Mondays.", "It's open from Tuesday to Sunday, 10 am to 6 pm.", "Tickets cost 4 euros for students.", "On Thursdays it's free for everyone under 18!", "You can get an audio guide in English.", "You can see original photos and even sit in a bus.", "How about Thursday?"] }
    ],
    schreiben: { woerter: 80, platzhalter: "Hi Maya, …" },
    muster: "<p>Hi Maya! Sorry, the museum is closed on Mondays. It's open from Tuesday to Sunday, 10 am to 6 pm. Don't worry about money: tickets for students are only 4 euros, and on Thursdays it's free for everyone under 18! There's an audio guide in English, so you'll understand everything. You can see original photos from the 1950s and even sit in a model of the bus. How about Thursday after school? 😊</p>",
    musterHinweis: "Weggelassen: Workshops für Schulklassen und das Café. Normaler Preis (8 €) auch, weil ihr beide Schüler seid.",
    checkliste: MEDIATION_CHECKLISTE
  },
  {
    id: "bp-en-mediation-3", fach: "englisch", kapitel: "e-2", quelle: "ergaenzt", sprache: "en",
    titel: "Mediation 3: Equality in Germany",
    ziel: "Einem amerikanischen Schüler erklären, was das Grundgesetz über Gleichheit sagt.",
    uebung: "englisch-u2-med3",
    aufgabe: "<p>Ethan, your e-pal from New Orleans, writes: <i>„I'm giving a presentation about equality. We have the Declaration of Independence: ‚All men are created equal.‘ Does Germany have a text like that? What does it say about equality?“</i></p>" +
      "<p>Read the German information and write Ethan an e-mail (about 80–100 words).</p>",
    material: { titel: "Aus einem Schulbuch-Text (vereinfacht)", text:
      "<p>Das <b>Grundgesetz</b> ist die Verfassung der Bundesrepublik Deutschland. Es wurde am 23. Mai 1949 unterzeichnet und verkündet, vier Jahre nach dem Ende des Zweiten Weltkriegs.</p>" +
      "<p>Artikel 1 beginnt mit dem Satz: „Die Würde des Menschen ist unantastbar.“ In Artikel 3 steht: „Alle Menschen sind vor dem Gesetz gleich.“ Außerdem darf niemand unter anderem wegen seines Geschlechts, seiner Herkunft, seiner Sprache oder seines Glaubens benachteiligt werden.</p>" +
      "<p>Der Bundestag, der im Reichstagsgebäude in Berlin sitzt, beschließt die Gesetze. Das Grundgesetz kann man kostenlos bestellen.</p>" },
    schritte: MEDIATION_SCHRITTE,
    hilfen: [
      { titel: "Nützliche Wendungen", punkte: ["Germany has a constitution called the „Grundgesetz“ (Basic Law).", "It was written in 1949, after the Second World War.", "Article 1 says that human dignity must be protected.", "Article 3 says: All people are equal before the law.", "Nobody may be treated worse because of their sex, where they come from, their language or their religion.", "Good luck with your presentation!"] }
    ],
    schreiben: { woerter: 100, platzhalter: "Hi Ethan, …" },
    muster: "<p>Hi Ethan,</p><p>that's a great topic! Yes, Germany has a text like that. It's our constitution, the „Grundgesetz“ (Basic Law). It was signed on 23 May 1949, four years after the Second World War.</p>" +
      "<p>The first article says that human dignity must never be hurt. Article 3 is about equality: „All people are equal before the law.“ It also says that nobody may be treated worse because of their sex, where they come from, their language or their religion.</p>" +
      "<p>Good luck with your presentation!</p><p>Best wishes,<br>Yahya</p>",
    musterHinweis: "Weggelassen: Bundestag/Reichstag und dass man das Grundgesetz bestellen kann.",
    checkliste: MEDIATION_CHECKLISTE
  },
  {
    id: "bp-en-cw-ellis", fach: "englisch", kapitel: "e-2", quelle: "lehrer", quellenangabe: "Arbeitsblatt Creative Writing: Arriving at Ellis Island", sprache: "en",
    titel: "Creative Writing: Arriving at Ellis Island",
    ziel: "Eine Coming-of-age-Geschichte in der Ich-Form schreiben, mit Gedanken und Gefühlen (ca. 200 Wörter).",
    aufgabe: "<p><b>New York Harbor, around 1900.</b> Imagine you are an immigrant on your way to America. Tell the story of your journey across the ocean and your arrival at Ellis Island. Write in the first person („I“) and show your thoughts and feelings. <b>(about 200 words)</b></p>",
    schritte: [
      { titel: "Beginning", text: "Ein junger Mensch (du, „I“) und sein bisheriges Leben: Wer bist du? Woher kommst du? Warum gehst du weg? <i>I was fourteen when my father said: „We're going to America.“</i>" },
      { titel: "Conflict", text: "Die echte Welt wird schwierig: die Reise auf dem Schiff (eng, laut, Sturm, seekrank, Heimweh). <i>The ship was crowded and the air smelled of …</i>" },
      { titel: "Rising tension", text: "Es wird spannender: Angst, Zweifel. Was, wenn sie dich nicht reinlassen? Die Kontrolle auf Ellis Island. <i>My hands were shaking when the doctor looked at me.</i>" },
      { titel: "Turning point", text: "Der Schlüsselmoment: Du siehst die Freiheitsstatue, oder du darfst durch. Du triffst eine Entscheidung. <i>Suddenly I saw her – the Statue of Liberty.</i>" },
      { titel: "Change", text: "Du bist ein anderer Mensch geworden: mutiger, erwachsener. Was hoffst du für dein neues Leben? <i>I wasn't the scared boy from the village any more.</i>" }
    ],
    ideen: [
      "<b>Who?</b> Who are you? Who is with you?",
      "<b>Where?</b> Where do you come from? Where are you going?",
      "<b>Why?</b> Why did you leave your home?",
      "<b>When?</b> When did you leave? How long is the trip?",
      "<b>What?</b> What do you see, hear and smell on the ship?",
      "<b>How?</b> How do you feel when you see America for the first time?",
      "<b>What happens?</b> What happens when you arrive at Ellis Island?",
      "<b>What next?</b> What are your hopes and dreams for your new life?"
    ],
    hilfen: [
      { titel: "Atmosphäre-Adjektive (vom Lehrer)", punkte: ["<b>negative:</b> gloomy, desolate, lonely, tense, uneasy, threatening, scary, hopeless, painful", "<b>positive:</b> hopeful, peaceful, cheerful, welcoming, liberating, joyous, confident, ecstatic", "The sky was <b>gloomy</b> and the sea looked <b>threatening</b>.", "Suddenly everything felt <b>hopeful</b> and <b>liberating</b>."] },
      { titel: "Gefühle zeigen", punkte: ["My heart was beating fast.", "I felt a lump in my throat.", "I couldn't stop smiling.", "Tears were running down my face.", "I was so scared that I couldn't speak.", "I had never felt so lonely / so happy."] },
      { titel: "Zeitwörter für die Spannung", punkte: ["At first … · Then … · After that …", "A few days later … · One night …", "Suddenly … · At that moment …", "Finally … · In the end …"] },
      { titel: "Grammatik einbauen (gibt Punkte!)", punkte: ["if Typ 3: <i>If we had stayed at home, we would have been hungry.</i>", "if Typ 2: <i>If I were brave, I would …</i>", "Gerund: <i>I couldn't avoid thinking of my mother.</i>", "to-Infinitiv: <i>I decided to be brave.</i> · <i>I promised to write.</i>"] }
    ],
    schreiben: { woerter: 200, platzhalter: "I was … years old when …" },
    muster: "<p><b>A new beginning</b></p>" +
      "<p>I was fourteen when my father decided to leave our village in Italy. „In America we will have a better life,“ he promised. I didn't want to go. All my friends were there.</p>" +
      "<p>The ship was crowded and dark. For twelve days we slept below deck with hundreds of other families. The air smelled of fish and sweat, and when the storm came, everybody was seasick. At night I felt lonely and the sea looked threatening. If we had stayed at home, I thought, I would have been safe.</p>" +
      "<p>Then, one cold morning, people started shouting. I ran up the stairs – and there she was: the Statue of Liberty, tall and green in the gloomy morning light. My heart was beating fast.</p>" +
      "<p>But at Ellis Island I was scared again. Doctors looked into our eyes and asked questions in English. My hands were shaking. Finally, a man smiled and let us through.</p>" +
      "<p>When I walked out of the building, I wasn't the frightened boy from the village any more. I had made it. I decided to learn English quickly and to start my new life with courage.</p>",
    musterHinweis: "Etwa 220 Wörter. Achte auf den Spannungsbogen: Beginning → Conflict → Rising tension → Turning point → Change. Erfundene Figur.",
    checkliste: [
      "Ich schreibe in der Ich-Form („I“).",
      "Mein Text folgt dem Spannungsbogen: Beginning, Conflict, Rising tension, Turning point, Change.",
      "Man merkt, wie sich die Figur am Ende verändert hat.",
      "Ich zeige Gedanken und Gefühle, nicht nur Handlung.",
      "Ich beschreibe Details: was ich sehe, höre, rieche.",
      "Ich habe mindestens 3 Atmosphäre-Adjektive benutzt.",
      "Ich erzähle im simple past (und kenne die unregelmäßigen Formen).",
      "Ich habe Zeitwörter benutzt (then, suddenly, finally …).",
      "Ich habe Absätze gemacht.",
      "Etwa 200 Wörter.",
      "Rechtschreibung geprüft."
    ]
  },
  {
    id: "bp-en-cw-bus", fach: "englisch", kapitel: "e-2", quelle: "ergaenzt", sprache: "en",
    titel: "Creative Writing: On the bus in Montgomery, 1955",
    ziel: "Coming-of-age-Geschichte: Ein Jugendlicher erlebt mit, wie Rosa Parks sitzen bleibt, und verändert sich (ca. 200 Wörter).",
    aufgabe: "<p><b>Montgomery, 1 December 1955.</b> Imagine you are a 15-year-old Black teenager on the bus when Rosa Parks refuses to give up her seat. Tell the story in the first person („I“). Show your thoughts and feelings and how this day changes you. <b>(about 200 words)</b></p>",
    schritte: [
      { titel: "Beginning", text: "Dein normales Leben: Schule, Familie, die Regeln im Bus, an die sich alle halten. <i>Every day I took the bus home and sat at the back.</i>" },
      { titel: "Conflict", text: "Der Bus ist voll, der Fahrer verlangt, dass Schwarze aufstehen. <i>„Move!“ the driver shouted.</i>" },
      { titel: "Rising tension", text: "Eine Frau bleibt sitzen. Alle schauen. Der Fahrer droht mit der Polizei. Was denkst du? Hast du Angst?" },
      { titel: "Turning point", text: "Die Polizei kommt, Rosa Parks wird verhaftet. Du entscheidest etwas: <i>At that moment I decided …</i>" },
      { titel: "Change", text: "Wie bist du danach? Machst du beim Boykott mit? <i>For 381 days I walked to school – and I was proud of every step.</i>" }
    ],
    ideen: [
      "<b>Who?</b> Who are you? Who is with you on the bus?",
      "<b>What?</b> What do you see and hear on the bus?",
      "<b>How?</b> How do the other people react? How do you feel?",
      "<b>Why?</b> Why is this moment so important for you?",
      "<b>What next?</b> What do you do the next day? How are you different now?"
    ],
    hilfen: [
      { titel: "Atmosphäre-Adjektive (vom Lehrer)", punkte: ["<b>negative:</b> tense, hostile, threatening, uneasy, alarming, grim", "<b>positive:</b> dignified, confident, hopeful, liberating", "The air on the bus was <b>tense</b>.", "She looked calm and <b>dignified</b>."] },
      { titel: "Wörter aus Unit 2", punkte: ["segregation · civil rights · discrimination against", "to stand up for your rights · to speak out", "prejudice · courage · to be afraid of", "boycott (Boykott) · arrested (verhaftet)"] },
      { titel: "Grammatik einbauen", punkte: ["if Typ 3: <i>If she had stood up, nothing would have changed.</i>", "Gerund: <i>We avoided taking the bus.</i>", "to-Infinitiv: <i>We decided to walk.</i>"] }
    ],
    schreiben: { woerter: 200, platzhalter: "It was a cold Thursday in December …" },
    muster: "<p><b>The day I stood up</b></p>" +
      "<p>It was a cold Thursday in December. Like every day, I took the bus home after school and sat in the back, where Black people had to sit. I never asked why. That was just the way things were.</p>" +
      "<p>The bus got fuller and fuller. When a white man got on, the driver shouted: „Move!“ Three people stood up. But the woman next to me, Mrs Parks, stayed in her seat. The air on the bus was tense. My heart was beating so loudly that I was sure everybody could hear it.</p>" +
      "<p>„I'll call the police,“ the driver said. „You may do that,“ she answered calmly. She looked so dignified. I was afraid, but I couldn't stop looking at her.</p>" +
      "<p>The police came and arrested her. At that moment something changed in me. If she had stood up, I would never have understood that you can say no.</p>" +
      "<p>A few days later the boycott started. For 381 days I walked to school, even in the rain. My feet hurt, but I felt proud. I wasn't a child any more. I had learned to stand up for my rights.</p>",
    musterHinweis: "Etwa 230 Wörter. Ausgedachte Hauptfigur, die Fakten (1955, Verhaftung, 381 Tage Boykott) stammen aus dem Lehrer-Material.",
    checkliste: [
      "Ich schreibe in der Ich-Form („I“).",
      "Mein Text folgt dem Spannungsbogen: Beginning, Conflict, Rising tension, Turning point, Change.",
      "Man merkt, wie sich die Figur am Ende verändert hat.",
      "Ich zeige Gedanken und Gefühle.",
      "Die Fakten stimmen (1955, Montgomery, Verhaftung, Busboykott).",
      "Ich habe Atmosphäre-Adjektive und Wörter aus Unit 2 benutzt.",
      "Ich erzähle im simple past.",
      "Etwa 200 Wörter, mit Absätzen.",
      "Rechtschreibung geprüft."
    ]
  }
);

/* ---------- So ist die Arbeit aufgebaut (Concept Map vom Lehrer) ---------- */

window.LEHRERPLAENE = (window.LEHRERPLAENE || []).concat([
  {
    id: "lp-en-u2", fach: "englisch", kapitel: "e-2", datum: "2027-01-11",
    titel: "Class Test Unit 2: U.S.A. – the 1960s",
    quellenangabe: "Concept Map „Class Test“",
    text: "So ist die Arbeit aufgebaut. Übe jeden Teil, die grünen Häkchen zeigen, was du schon gemacht hast.",
    teile: [
      { titel: "1 Mediation", text: "Deutscher Text → Englisch: Wer braucht was und warum? Nicht Wort für Wort, nur das Wichtige, deutsche Dinge erklären, richtige Textsorte.",
        ids: ["bp-en-mediation-1", "bp-en-mediation-2", "bp-en-mediation-3"] },
      { titel: "2 Grammar", text: "Conditionals Typ 1, 2, 3 und Gerund oder to-infinitive.",
        ids: ["englisch-u2-if3", "englisch-u2-if-mix", "englisch-conditionals-1", "englisch-u2-gerund"] },
      { titel: "3 Creative Writing", text: "Coming-of-age story: „I“, Gedanken und Gefühle, Details. Junge Figur → Konflikt → Wendepunkt → Veränderung.",
        ids: ["bp-en-cw-ellis", "bp-en-cw-bus", "engl-vok-atmosphere-neg", "engl-vok-atmosphere-pos"] },
      { titel: "Wissen und Vokabeln", text: "Zeitleiste 1776–1968, American Dream, Rosa Parks, Malcolm X und die Wörter aus Unit 2.",
        ids: ["englisch-u2-wissen", "engl-vok-u2-intro", "engl-vok-u2-a1", "engl-vok-u2-a2", "engl-vok-u2-b", "engl-vok-u2-c"] }
    ]
  }
]);
