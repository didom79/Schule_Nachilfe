/* Französisch – Tests (Lehrwerk: À plus! 2, Cornelsen)
 * Tests aus dem Buch bekommen quelle: "buch" und quellenangabe, z. B. "À plus! 2, Unité 2, S. 34".
 * Dieser erste Test ist ergänzt und stammt nicht aus dem Buch.
 */

addTest({
  id: "franz-passe-compose-1",
  fach: "franzoesisch",
  titel: "Le passé composé mit avoir und être",
  beschreibung: "Über Vergangenes sprechen: Hilfsverb + participe passé, mit Akzenten.",
  quelle: "ergaenzt",
  regeln: [
    {
      titel: "So wird das passé composé gebildet",
      text: "Hilfsverb <b>avoir</b> oder <b>être</b> im Präsens + <b>participe passé</b>.",
      beispiele: ["j'<b>ai</b> mang<b>é</b> (ich habe gegessen)", "nous <b>sommes</b> all<b>és</b> (wir sind gegangen)"]
    },
    {
      titel: "Das participe passé der regelmäßigen Verben",
      text: "Verben auf <b>-er</b> → <b>-é</b> (manger → mangé). Verben auf <b>-ir</b> → <b>-i</b> (finir → fini). Verben auf <b>-re</b> → <b>-u</b> (attendre → attendu).",
      beispiele: ["Achtung, unregelmäßig: faire → fait, prendre → pris, voir → vu, avoir → eu, être → été"]
    },
    {
      titel: "Wann être?",
      text: "Die meisten Verben nehmen <b>avoir</b>. Mit <b>être</b> stehen vor allem Verben der Bewegung und des Bleibens: aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, (re)devenir, retourner, rentrer.",
      beispiele: ["Merkhilfe: Viele davon kann man sich als „Haus“ vorstellen: hinein, hinaus, hinauf, hinunter, bleiben, fallen …"]
    },
    {
      titel: "Angleichung bei être",
      text: "Bei <b>être</b> richtet sich das participe passé nach dem Subjekt: weiblich <b>+e</b>, Mehrzahl <b>+s</b>, weiblich Mehrzahl <b>+es</b>.",
      beispiele: ["il est parti · elle est parti<b>e</b>", "ils sont parti<b>s</b> · elles sont parti<b>es</b>"]
    },
    {
      titel: "Verneinung",
      text: "<b>ne … pas</b> umschließt das <b>Hilfsverb</b>, nicht das participe passé.",
      beispiele: ["Je <b>n'</b>ai <b>pas</b> mangé.", "Elle <b>n'</b>est <b>pas</b> venue."]
    }
  ],
  fragen: [
    { typ: "eingabe", sprache: "fr", frage: "J'___ une pizza. <i>(manger)</i>", antworten: ["ai mangé"], regel: 1,
      erklaerung: "manger nimmt avoir: j'<b>ai</b>. -er → -é: mang<b>é</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Nous ___ au cinéma. <i>(aller, nous = Jungen)</i>", antworten: ["sommes allés"], regel: 3,
      erklaerung: "aller nimmt être: nous <b>sommes</b>. Mehrzahl → all<b>és</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Elle ___ à huit heures. <i>(partir)</i>", antworten: ["est partie"], regel: 3,
      erklaerung: "partir nimmt être. Elle ist weiblich → parti<b>e</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Ils ___ leurs devoirs. <i>(finir)</i>", antworten: ["ont fini"], regel: 1,
      erklaerung: "finir nimmt avoir: ils <b>ont</b>. -ir → -i: fin<b>i</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Tu ___ le film ? <i>(voir)</i>", antworten: ["as vu"], regel: 1,
      erklaerung: "voir ist unregelmäßig: participe passé <b>vu</b>. tu <b>as</b> vu." },
    { typ: "eingabe", sprache: "fr", frage: "Wie heißt das participe passé von <b>faire</b>?", antworten: ["fait"], regel: 1,
      erklaerung: "faire → <b>fait</b> (j'ai fait mes devoirs)." },
    { typ: "eingabe", sprache: "fr", frage: "Wie heißt das participe passé von <b>prendre</b>?", antworten: ["pris"], regel: 1,
      erklaerung: "prendre → <b>pris</b> (j'ai pris le bus)." },
    { typ: "eingabe", sprache: "fr", frage: "Elles ___ hier soir. <i>(arriver)</i>", antworten: ["sont arrivées"], regel: 3,
      erklaerung: "arriver nimmt être. Elles = weiblich Mehrzahl → arriv<b>ées</b>." },
    { typ: "auswahl", frage: "Welches Verb bildet das passé composé mit <b>être</b>?", optionen: ["rester", "manger", "regarder", "jouer"], richtig: 0, regel: 2,
      erklaerung: "<b>rester</b> (bleiben) gehört zu den être-Verben: je suis resté(e)." },
    { typ: "auswahl", frage: "Welcher Satz ist richtig verneint?", optionen: ["Je n'ai pas mangé.", "Je n'ai mangé pas.", "Je ne pas ai mangé.", "Je ai ne pas mangé."], richtig: 0, regel: 4,
      erklaerung: "ne … pas steht um das Hilfsverb herum: je <b>n'</b>ai <b>pas</b> mangé." },
    { typ: "eingabe", sprache: "fr", frage: "Wie heißt das participe passé von <b>être</b>?", antworten: ["été"], regel: 1,
      erklaerung: "être → <b>été</b>, mit zwei accents aigus (j'ai été malade)." }
  ],
  spickzettel: [
    { titel: "Bildung", punkte: ["avoir / être (Präsens) + participe passé", "j'ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont", "je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont"] },
    { titel: "participe passé", punkte: ["-er → -é · -ir → -i · -re → -u", "faire → fait · prendre → pris · voir → vu", "avoir → eu · être → été"] },
    { titel: "être-Verben", punkte: ["aller, venir, arriver, partir, entrer, sortir", "monter, descendre, rester, tomber, naître, mourir, rentrer, retourner", "Angleichung: +e (weiblich), +s (Mehrzahl), +es"] },
    { titel: "Verneinung", punkte: ["Je <b>n'</b>ai <b>pas</b> vu. · Il <b>n'</b>est <b>pas</b> venu."] }
  ]
});
