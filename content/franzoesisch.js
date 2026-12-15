/* Französisch – Tests (Lehrwerk: À plus! 2, Cornelsen)
 * Tests aus dem Buch bekommen quelle: "buch" und quellenangabe, z. B. "À plus! 2, Unité 2, S. 34".
 * Alle Grammatiktests hier sind ergänzt: Die Themen stehen im Inhaltsverzeichnis von À plus! 2,
 * die Aufgaben sind selbst geschrieben (die Grammatikseiten des Buchs lagen nicht vor).
 * Vokabeltests entstehen automatisch aus content/vokabeln-fr.js.
 */

addTest({
  id: "franz-passe-compose-1",
  fach: "franzoesisch",
  titel: "Le passé composé mit avoir und être",
  beschreibung: "Über Vergangenes sprechen: Hilfsverb + participe passé, mit Akzenten.",
  quelle: "ergaenzt",
  kapitel: "f-u2",
  art: "uebung",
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


/* ---------- Unité 1: Bienvenue à Nantes ! ---------- */

addTest({
  id: "franz-u1-v1-qui-ou",
  fach: "franzoesisch",
  titel: "Unité 1 · Volet 1: qui/où, Adjektive, sortir und partir",
  beschreibung: "Relativsätze mit qui und où, wo das Adjektiv steht, und die Verben sortir und partir.",
  quelle: "ergaenzt",
  kapitel: "f-u1",
  art: "uebung",
  regeln: [
    {
      titel: "Relativpronomen qui",
      text: "<b>qui</b> (der, die, das) ist das <b>Subjekt</b> im Relativsatz. Danach kommt direkt das <b>Verb</b>.",
      beispiele: ["C'est une fille <b>qui</b> habite ici. (die hier wohnt)", "Le fleuve <b>qui</b> traverse Nantes, c'est la Loire."]
    },
    {
      titel: "Relativpronomen où",
      text: "<b>où</b> (wo) steht nach einem <b>Ort</b> (oder einer Zeit). Danach kommt ein Subjekt: je, tu, il …",
      beispiele: ["C'est le parc <b>où</b> je vais souvent.", "Nantes est une ville <b>où</b> il y a beaucoup de ponts."]
    },
    {
      titel: "Wo steht das Adjektiv?",
      text: "Die meisten Adjektive stehen <b>nach</b> dem Nomen (Farben, Herkunft, lange Adjektive). Kurze, häufige Adjektive stehen <b>davor</b>: petit, grand, jeune, vieux, beau, joli, bon, mauvais, nouveau, premier, dernier, vrai, super. Das Adjektiv richtet sich nach dem Nomen: weiblich +e, Mehrzahl +s.",
      beispiele: ["une maison <b>moderne</b> · un monument <b>extraordinaire</b>", "une <b>petite</b> maison · un <b>grand</b> château · une <b>jolie</b> place"]
    },
    {
      titel: "sortir und partir",
      text: "Im Singular fällt der letzte Konsonant des Stamms weg, im Plural ist er wieder da.",
      beispiele: ["je sors, tu sors, il/elle/on sort, nous sortons, vous sortez, ils/elles sortent", "je pars, tu pars, il/elle/on part, nous partons, vous partez, ils/elles partent"]
    }
  ],
  fragen: [
    { typ: "auswahl", frage: "C'est une fille ___ habite à Nantes.", optionen: ["qui", "où"], richtig: 0, regel: 0,
      erklaerung: "Nach der Lücke kommt direkt das Verb (habite) → <b>qui</b>." },
    { typ: "auswahl", frage: "C'est le parc ___ je vais souvent.", optionen: ["qui", "où"], richtig: 1, regel: 1,
      erklaerung: "Le parc ist ein Ort, danach kommt ein Subjekt (je) → <b>où</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Nantes est une ville ___ il y a beaucoup de ponts.", antworten: ["où"], regel: 1,
      erklaerung: "Ort + Subjekt (il) → <b>où</b>, mit accent grave! (ou ohne Akzent heißt „oder“)." },
    { typ: "eingabe", sprache: "fr", frage: "J'ai un ami ___ aime le ping-pong.", antworten: ["qui"], regel: 0,
      erklaerung: "Direkt danach das Verb (aime) → <b>qui</b>." },
    { typ: "auswahl", frage: "Le château ___ se trouve au centre-ville est très célèbre.", optionen: ["qui", "où"], richtig: 0, regel: 0,
      erklaerung: "Der Château ist hier Subjekt im Relativsatz (er befindet sich …) → <b>qui</b>." },
    { typ: "auswahl", frage: "C'est le skatepark ___ on chille le samedi.", optionen: ["qui", "où"], richtig: 1, regel: 1,
      erklaerung: "Ort + Subjekt (on) → <b>où</b>." },
    { typ: "auswahl", frage: "Welche Stellung ist richtig?", optionen: ["une maison moderne", "une moderne maison"], richtig: 0, regel: 2,
      erklaerung: "moderne ist kein kurzes „Vorne-Adjektiv“ → steht <b>nach</b> dem Nomen." },
    { typ: "auswahl", frage: "Welche Stellung ist richtig?", optionen: ["un château grand", "un grand château"], richtig: 1, regel: 2,
      erklaerung: "<b>grand</b> gehört zu den kurzen Adjektiven, die <b>vor</b> dem Nomen stehen." },
    { typ: "auswahl", frage: "Welche Stellung ist richtig?", optionen: ["une jolie place", "une place jolie"], richtig: 0, regel: 2,
      erklaerung: "<b>joli/jolie</b> steht vor dem Nomen." },
    { typ: "eingabe", sprache: "fr", frage: "C'est une ___ maison. <i>(petit)</i>", antworten: ["petite"], regel: 2,
      erklaerung: "maison ist weiblich → peti<b>te</b>. petit steht vor dem Nomen." },
    { typ: "eingabe", sprache: "fr", frage: "Le samedi, nous ___ avec nos copains. <i>(sortir)</i>", antworten: ["sortons"], regel: 3,
      erklaerung: "nous sort<b>ons</b> – im Plural ist das t wieder da." },
    { typ: "eingabe", sprache: "fr", frage: "Elle ___ le soir. <i>(sortir)</i>", antworten: ["sort"], regel: 3,
      erklaerung: "il/elle/on <b>sort</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Je ___ à 8 heures. <i>(partir)</i>", antworten: ["pars"], regel: 3,
      erklaerung: "je <b>pars</b> – das t vom Stamm fällt im Singular weg." },
    { typ: "eingabe", sprache: "fr", frage: "Ils ___ en week-end. <i>(partir)</i>", antworten: ["partent"], regel: 3,
      erklaerung: "ils/elles <b>partent</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Vous ___ ce soir ? <i>(sortir)</i>", antworten: ["sortez"], regel: 3,
      erklaerung: "vous sort<b>ez</b>." }
  ],
  spickzettel: [
    { titel: "qui oder où?", punkte: ["<b>qui</b> + Verb: une fille <b>qui</b> habite ici", "<b>où</b> + Subjekt: la ville <b>où</b> j'habite", "où mit Akzent = wo · ou ohne Akzent = oder"] },
    { titel: "Adjektive davor", punkte: ["petit, grand, jeune, vieux, beau, joli, bon, mauvais, nouveau, premier, dernier, vrai, super", "alle anderen meist danach: une ville moderne, un pont célèbre"] },
    { titel: "sortir / partir", punkte: ["je sors, tu sors, il sort, nous sortons, vous sortez, ils sortent", "je pars, tu pars, il part, nous partons, vous partez, ils partent"] }
  ]
});

addTest({
  id: "franz-u1-v2-quel-venir",
  fach: "franzoesisch",
  titel: "Unité 1 · Volet 2: quel, Ordnungszahlen, venir, Weg beschreiben",
  beschreibung: "Fragebegleiter quel/quelle, deuxième, troisième …, das Verb venir und den Weg erklären.",
  quelle: "ergaenzt",
  kapitel: "f-u1",
  art: "uebung",
  regeln: [
    {
      titel: "Fragebegleiter quel",
      text: "<b>quel</b> (welcher/welche/welches, was für ein) richtet sich nach dem Nomen: männlich <b>quel</b>, weiblich <b>quelle</b>, Mehrzahl <b>quels</b> / <b>quelles</b>. Alle vier klingen gleich!",
      beispiele: ["<b>Quel</b> est le nom de la rue ?", "<b>Quelle</b> est la hauteur de la tour ?", "<b>Quels</b> films … ? · <b>Quelles</b> villes … ?"]
    },
    {
      titel: "Ordnungszahlen",
      text: "Zahl + <b>-ième</b>: deux → deux<b>ième</b>, trois → trois<b>ième</b>. Endet die Zahl auf -e, fällt das e weg: quatre → quatr<b>ième</b>. Achtung: cinq → cinq<b>u</b>ième, neuf → neu<b>v</b>ième. Ausnahme: 1. = <b>premier</b> / <b>première</b>.",
      beispiele: ["la <b>première</b> rue · le <b>deuxième</b> pont · la <b>troisième</b> place"]
    },
    {
      titel: "Das Verb venir",
      text: "je viens, tu viens, il/elle/on vient, nous venons, vous venez, ils/elles viennent. Achtung: ils vie<b>nn</b>ent mit zwei n.",
      beispiele: ["Tu <b>viens</b> chez moi, mercredi ?", "Ils <b>viennent</b> de Nantes."]
    },
    {
      titel: "Den Weg beschreiben",
      text: "Mit tu: tu prends, tu continues, tu traverses. Mit vous: vous prenez, vous continuez, vous traversez.",
      beispiele: ["Tu prends <b>à gauche</b> / <b>à droite</b>.", "Vous continuez <b>tout droit</b> <b>jusqu'au</b> pont.", "Le bâtiment est <b>en face</b>."]
    }
  ],
  fragen: [
    { typ: "auswahl", frage: "___ est ton nom ?", optionen: ["Quel", "Quelle", "Quels", "Quelles"], richtig: 0, regel: 0,
      erklaerung: "le nom ist männlich Einzahl → <b>Quel</b>." },
    { typ: "auswahl", frage: "___ est la hauteur de la tour ?", optionen: ["Quel", "Quelle", "Quels", "Quelles"], richtig: 1, regel: 0,
      erklaerung: "la hauteur ist weiblich → <b>Quelle</b>." },
    { typ: "eingabe", sprache: "fr", frage: "___ monuments est-ce que tu aimes ?", antworten: ["quels"], regel: 0,
      erklaerung: "les monuments: männlich Mehrzahl → <b>Quels</b>." },
    { typ: "eingabe", sprache: "fr", frage: "___ rues sont piétonnes ?", antworten: ["quelles"], regel: 0,
      erklaerung: "les rues: weiblich Mehrzahl → <b>Quelles</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Tu prends la ___ rue à droite. <i>(2.)</i>", antworten: ["deuxième"], regel: 1,
      erklaerung: "deux + ième = <b>deuxième</b>, mit accent grave auf dem è." },
    { typ: "eingabe", sprache: "fr", frage: "C'est le ___ pont. <i>(3.)</i>", antworten: ["troisième"], regel: 1,
      erklaerung: "trois + ième = <b>troisième</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Elle habite au ___ étage. <i>(4.)</i>", antworten: ["quatrième"], regel: 1,
      erklaerung: "quatre ohne e + ième = <b>quatrième</b>." },
    { typ: "auswahl", frage: "Wie heißt „die erste Straße“?", optionen: ["la première rue", "la unième rue", "la premier rue"], richtig: 0, regel: 1,
      erklaerung: "1. ist eine Ausnahme: <b>premier</b> (m.) / <b>première</b> (f.). rue ist weiblich." },
    { typ: "auswahl", frage: "Welche Ordnungszahl ist richtig geschrieben (5.)?", optionen: ["cinquième", "cinqième", "cinquème"], richtig: 0, regel: 1,
      erklaerung: "cinq bekommt ein <b>u</b> dazu: cinq<b>u</b>ième." },
    { typ: "eingabe", sprache: "fr", frage: "Nous ___ de Nantes. <i>(venir)</i>", antworten: ["venons"], regel: 2,
      erklaerung: "nous <b>venons</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Tu ___ avec nous ? <i>(venir)</i>", antworten: ["viens"], regel: 2,
      erklaerung: "tu <b>viens</b> (wie je viens)." },
    { typ: "eingabe", sprache: "fr", frage: "Ils ___ chez moi samedi. <i>(venir)</i>", antworten: ["viennent"], regel: 2,
      erklaerung: "ils/elles <b>viennent</b> – mit zwei n!" },
    { typ: "eingabe", sprache: "fr", frage: "Vous ___ mercredi ? <i>(venir)</i>", antworten: ["venez"], regel: 2,
      erklaerung: "vous <b>venez</b>." },
    { typ: "auswahl", sprache: "fr", frage: "Was heißt <b>geradeaus</b>?", optionen: ["tout droit", "à droite", "en face", "à gauche"], richtig: 0, regel: 3,
      vorlesen: { vorher: null, nachher: "tout droit" },
      erklaerung: "<b>tout droit</b> = geradeaus. à droite = rechts, à gauche = links, en face = gegenüber." },
    { typ: "eingabe", sprache: "fr", frage: "Vous continuez tout droit ___ pont. <i>(bis zur Brücke)</i>", antworten: ["jusqu'au"], regel: 3,
      erklaerung: "jusqu'à + le = <b>jusqu'au</b> (wie à + le = au)." }
  ],
  spickzettel: [
    { titel: "quel", punkte: ["quel (m.) · quelle (f.) · quels (m. Pl.) · quelles (f. Pl.)"] },
    { titel: "Ordnungszahlen", punkte: ["1. premier/première · 2. deuxième · 3. troisième · 4. quatrième", "5. cinquième · 9. neuvième · 10. dixième"] },
    { titel: "venir", punkte: ["je viens, tu viens, il vient, nous venons, vous venez, ils viennent"] },
    { titel: "Weg", punkte: ["à gauche · à droite · tout droit · jusqu'à · en face", "tu prends / vous prenez la deuxième rue à droite"] }
  ]
});

addTest({
  id: "franz-u1-v3-re-verben",
  fach: "franzoesisch",
  titel: "Unité 1 · Volet 3: Verben auf -re und il faut",
  beschreibung: "attendre, répondre, descendre, il faut / il ne faut pas und Wörter am Bahnhof.",
  quelle: "ergaenzt",
  kapitel: "f-u1",
  art: "uebung",
  regeln: [
    {
      titel: "Verben auf -re",
      text: "Stamm = Infinitiv ohne -re (attend-). Endungen: <b>-s, -s, –, -ons, -ez, -ent</b>. Bei il/elle/on kommt <b>nichts</b> dazu, man hört das d nicht.",
      beispiele: ["j'attends, tu attends, il/elle/on attend, nous attendons, vous attendez, ils/elles attendent", "genauso: répondre, descendre, vendre, perdre, entendre"]
    },
    {
      titel: "il faut / il ne faut pas",
      text: "<b>il faut</b> + Infinitiv = man muss / wir müssen. <b>il ne faut pas</b> + Infinitiv = man darf nicht. ne … pas steht um <b>faut</b> herum.",
      beispiele: ["<b>Il faut</b> attendre.", "<b>Il ne faut pas</b> oublier les billets."]
    },
    {
      titel: "Am Bahnhof",
      text: "le train (Zug), le billet (Fahrkarte), la voie (Gleis), le quai (Bahnsteig), le départ (Abfahrt), une annonce (Ansage), la valise (Koffer), rater le train (den Zug verpassen).",
      beispiele: ["Le train est sur la voie 3.", "Vite ! Je ne veux pas rater mon train !"]
    }
  ],
  fragen: [
    { typ: "eingabe", sprache: "fr", frage: "J'___ le train. <i>(attendre)</i>", antworten: ["attends"], regel: 0,
      erklaerung: "j'attend<b>s</b> – bei je kommt ein -s dazu." },
    { typ: "auswahl", frage: "Il ___ devant la gare. <i>(attendre)</i>", optionen: ["attend", "attendt", "attende", "attends"], richtig: 0, regel: 0,
      erklaerung: "Bei il/elle/on kommt keine Endung dazu: il <b>attend</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Elle ___ à sa mère. <i>(répondre)</i>", antworten: ["répond"], regel: 0,
      erklaerung: "elle <b>répond</b> – ohne Endung, mit accent aigu auf dem é." },
    { typ: "eingabe", sprache: "fr", frage: "Tu ___ à la question ? <i>(répondre)</i>", antworten: ["réponds"], regel: 0,
      erklaerung: "tu répond<b>s</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Nous ___ du train. <i>(descendre)</i>", antworten: ["descendons"], regel: 0,
      erklaerung: "nous descend<b>ons</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Vous ___ ici ? <i>(descendre)</i>", antworten: ["descendez"], regel: 0,
      erklaerung: "vous descend<b>ez</b> (Steigen Sie hier aus?)." },
    { typ: "eingabe", sprache: "fr", frage: "Elles ___ le bus. <i>(attendre)</i>", antworten: ["attendent"], regel: 0,
      erklaerung: "elles attend<b>ent</b> – das -ent hört man nicht." },
    { typ: "eingabe", sprache: "fr", frage: "Je ___ ma valise. <i>(perdre)</i>", antworten: ["perds"], regel: 0,
      erklaerung: "perdre geht wie attendre: je perd<b>s</b>." },
    { typ: "auswahl", frage: "Man darf die Fahrkarten nicht vergessen.", optionen: ["Il ne faut pas oublier les billets.", "Il faut ne pas oublier les billets.", "Il ne pas faut oublier les billets."], richtig: 0, regel: 1,
      erklaerung: "ne … pas steht um <b>faut</b>: Il <b>ne</b> faut <b>pas</b> + Infinitiv." },
    { typ: "eingabe", sprache: "fr", frage: "Il ___ attendre une minute. <i>(man muss)</i>", antworten: ["faut"], regel: 1,
      erklaerung: "<b>il faut</b> + Infinitiv = man muss." },
    { typ: "auswahl", sprache: "fr", frage: "Was heißt <b>das Gleis</b>?", optionen: ["la voie", "le quai", "le billet", "le départ"], richtig: 0, regel: 2,
      vorlesen: { vorher: null, nachher: "la voie" },
      erklaerung: "<b>la voie</b> = das Gleis. le quai = der Bahnsteig." },
    { typ: "auswahl", sprache: "fr", frage: "Was heißt <b>den Zug verpassen</b>?", optionen: ["rater le train", "prendre le train", "attendre le train", "descendre du train"], richtig: 0, regel: 2,
      vorlesen: { vorher: null, nachher: "rater le train" },
      erklaerung: "<b>rater</b> = verpassen." }
  ],
  spickzettel: [
    { titel: "Verben auf -re", punkte: ["j'attends · tu attends · il attend · nous attendons · vous attendez · ils attendent", "auch: répondre, descendre, vendre, perdre, entendre"] },
    { titel: "il faut", punkte: ["Il faut + Infinitiv = man muss", "Il ne faut pas + Infinitiv = man darf nicht"] },
    { titel: "Bahnhof", punkte: ["le train · le billet · la voie · le quai · le départ · une annonce · la valise · rater"] }
  ]
});

addTest({
  id: "franz-u1-klassenarbeit",
  fach: "franzoesisch",
  titel: "Unité 1 · Klassenarbeit üben (alles gemischt)",
  beschreibung: "Grammatik und Wortschatz aus Unité 1 gemischt, wie in einer Klassenarbeit.",
  quelle: "ergaenzt",
  kapitel: "f-u1",
  art: "klassenarbeit",
  regeln: [
    { titel: "qui / où", text: "<b>qui</b> + Verb (Subjekt), <b>où</b> + Subjekt (Ort).", beispiele: ["le pont <b>qui</b> traverse la Loire", "la ville <b>où</b> j'habite"] },
    { titel: "Adjektive", text: "Meist nach dem Nomen. Davor: petit, grand, jeune, vieux, beau, joli, bon, mauvais, nouveau, premier, dernier, vrai. Angleichung +e / +s." },
    { titel: "Verben", text: "sortir/partir: je sors, nous sortons · venir: je viens, ils viennent · -re: j'attends, il attend, nous attendons." },
    { titel: "quel und Ordnungszahlen", text: "quel/quelle/quels/quelles nach dem Nomen. deuxième, troisième, quatrième, cinquième, neuvième; aber premier/première." }
  ],
  fragen: [
    { typ: "eingabe", sprache: "fr", frage: "La Loire est le fleuve ___ traverse Nantes.", antworten: ["qui"], regel: 0,
      erklaerung: "Direkt danach kommt das Verb → <b>qui</b>." },
    { typ: "eingabe", sprache: "fr", frage: "C'est la place ___ on se retrouve.", antworten: ["où"], regel: 0,
      erklaerung: "Ort + Subjekt (on) → <b>où</b>." },
    { typ: "auswahl", frage: "Welcher Satz ist richtig?", optionen: ["Nantes est une belle ville.", "Nantes est une ville belle.", "Nantes est une beau ville."], richtig: 0, regel: 1,
      erklaerung: "beau steht vor dem Nomen und wird weiblich: une <b>belle</b> ville." },
    { typ: "eingabe", sprache: "fr", frage: "Les rues ___ sont jolies. <i>(piéton)</i>", antworten: ["piétonnes"], regel: 1,
      erklaerung: "weiblich Mehrzahl: piéton<b>nes</b> (n wird verdoppelt)." },
    { typ: "eingabe", sprache: "fr", frage: "On ___ à 9 heures. <i>(partir)</i>", antworten: ["part"], regel: 2,
      erklaerung: "il/elle/<b>on part</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Mes parents ___ ce soir. <i>(sortir)</i>", antworten: ["sortent"], regel: 2,
      erklaerung: "ils sort<b>ent</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Elle ___ de Paris. <i>(venir)</i>", antworten: ["vient"], regel: 2,
      erklaerung: "il/elle <b>vient</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Nous ___ le tram. <i>(attendre)</i>", antworten: ["attendons"], regel: 2,
      erklaerung: "nous attend<b>ons</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Il ne ___ pas aux messages. <i>(répondre)</i>", antworten: ["répond"], regel: 2,
      erklaerung: "il <b>répond</b> – keine Endung." },
    { typ: "auswahl", frage: "___ sont tes spécialités préférées ?", optionen: ["Quelles", "Quels", "Quelle", "Quel"], richtig: 0, regel: 3,
      erklaerung: "les spécialités: weiblich Mehrzahl → <b>Quelles</b>." },
    { typ: "eingabe", sprache: "fr", frage: "C'est la ___ fois que je vais à Nantes ! <i>(1.)</i>", antworten: ["première"], regel: 3,
      erklaerung: "la fois ist weiblich → <b>première</b>." },
    { typ: "eingabe", sprache: "fr", frage: "Tu prends la ___ rue à gauche. <i>(9.)</i>", antworten: ["neuvième"], regel: 3,
      erklaerung: "neuf → neu<b>v</b>ième." },
    { typ: "auswahl", sprache: "fr", frage: "Wie sagst du: „Geh geradeaus bis zur Kreuzung und dann links.“", optionen: ["Tu continues tout droit jusqu'au carrefour et ensuite, tu prends à gauche.", "Tu continues à droite jusqu'au carrefour et ensuite, tu prends tout droit.", "Tu traverses le carrefour en face et ensuite, tu prends à droite."], richtig: 0, regel: 3,
      vorlesen: { vorher: null, nachher: "Tu continues tout droit jusqu'au carrefour et ensuite, tu prends à gauche." },
      erklaerung: "tout droit = geradeaus, jusqu'au carrefour = bis zur Kreuzung, à gauche = links." },
    { typ: "eingabe", sprache: "fr", frage: "Wie heißt <b>die Brücke</b> auf Französisch? <i>(mit Artikel)</i>", antworten: ["le pont", "un pont"], regel: 1,
      vorlesen: { vorher: null, nachher: "le pont" },
      erklaerung: "<b>le pont</b> – männlich, obwohl es auf Deutsch „die“ Brücke heißt." },
    { typ: "eingabe", sprache: "fr", frage: "Wie heißt <b>die Straßenbahn</b> auf Französisch? <i>(mit Artikel)</i>", antworten: ["le tram", "un tram"], regel: 1,
      vorlesen: { vorher: null, nachher: "le tram" },
      erklaerung: "<b>le tram</b> – männlich." },
    { typ: "eingabe", sprache: "fr", frage: "Wie heißt <b>der Bahnsteig</b> auf Französisch? <i>(mit Artikel)</i>", antworten: ["le quai", "un quai"], regel: 1,
      vorlesen: { vorher: null, nachher: "le quai" },
      erklaerung: "<b>le quai</b>. Das Gleis heißt la voie." }
  ],
  spickzettel: [
    { titel: "Grammatik Unité 1", punkte: ["qui + Verb · où + Subjekt", "Adjektive davor: petit, grand, jeune, vieux, beau, joli, bon, mauvais, nouveau, premier, dernier, vrai", "quel / quelle / quels / quelles", "deuxième, troisième, quatrième, cinquième, neuvième · premier/première"] },
    { titel: "Verben", punkte: ["sortir: je sors … nous sortons … ils sortent", "partir: je pars … nous partons … ils partent", "venir: je viens … nous venons … ils viennent", "attendre: j'attends … il attend … ils attendent"] },
    { titel: "Achtung Geschlecht", punkte: ["le pont (die Brücke) · le tram (die Straßenbahn) · la place (der Platz) · le fleuve (der Fluss)"] }
  ]
});
