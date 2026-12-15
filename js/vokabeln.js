/*
 * Vokabeltrainer: baut aus einer Wortliste automatisch einen Test.
 * addVokabeln({ id, kapitel, titel, seite, woerter: [["le pont", "die Brücke"], ...] })
 *
 * Aufbau des Tests (Driss' Wunsch, 15.12.2026):
 *  - Fragen 0 … N-1: Französisch → Deutsch ankreuzen (Aufwärmen)
 *  - Fragen N … 2N-1: Deutsch → Französisch selbst schreiben, bei Nomen mit Artikel
 *    (Wörter mit * vorne werden auch hier nur angekreuzt)
 * Eine Runde nimmt bis zu RUNDE Wörter zufällig (siehe starteQuiz in js/app.js).
 * Die Reihenfolge der Wörter in einer Gruppe nicht umsortieren: "Meine Fehler" merkt sich die Nummer der Frage.
 *
 * Englisch (15.12.2026): addVokabeln({ sprache: "en", ... }) – gleicher Ablauf, ohne Artikel-Pflicht.
 * "to" vor Verben darf man weglassen, "sb./sth." auch; "colour / color" heißt: beide Schreibweisen gelten.
 * Optional: quelle/quellenangabe überschreiben (z. B. Wortliste vom Lehrer).
 */
(function (root) {
  "use strict";

  var RUNDE = 10;
  var POOL = {}; // je Sprache alle deutschen Bedeutungen, für Ablenker in kleinen Gruppen

  var SPRACHEN = {
    fr: { name: "Französisch", lang: "fr", testPrefix: "franz-vok-", fach: "franzoesisch", buch: "À plus! 2, Liste des mots, S. " },
    en: { name: "Englisch", lang: "en", testPrefix: "engl-vok-", fach: "englisch", buch: "English G Access 4, Vocabulary, S. " }
  };

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Fester Zufall pro Gruppe, damit die Antwortmöglichkeiten bei jedem Laden gleich bleiben
  function zufall(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return function () {
      h = (h + 0x6D2B79F5) | 0;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function sauber(text) {
    return String(text)
      .replace(/\s*\b(sb\.|sth\.)\/(sb\.|sth\.)/g, " ")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s*\+\s*(Infinitiv|Jahreszahl)/g, "")
      .replace(/…/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Zum Vorlesen: Schrägstriche als kurze Pause
  function sprechText(fr) {
    return sauber(fr).replace(/\s*\/\s*/g, ", ");
  }

  function istNomen(fr) {
    return /^(le|la|les|un|une|l')[\s\/']/.test(sauber(fr)) || /^l'/.test(sauber(fr));
  }

  // Alle Schreibweisen, die als richtig zählen
  function antwortenVon(fr) {
    var liste = [];
    function add(v) {
      v = String(v).replace(/\s+/g, " ").trim();
      if (v && liste.indexOf(v) === -1) liste.push(v);
    }
    var basis = sauber(fr);
    add(basis);
    if (basis.indexOf(" / ") !== -1) basis.split(" / ").forEach(add);

    // ohne qn/qc (und ohne übrig gebliebene Präposition am Ende)
    liste.slice().forEach(function (v) {
      var ohne = v.replace(/(^|\s)(qn|qc)(\/(qn|qc))?(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();
      if (ohne !== v) {
        add(ohne);
        add(ohne.replace(/\s(à|de|sur|contre)$/, ""));
      }
    });

    // Schrägstrich ohne Leerzeichen: vrai/vraie, le/la jeune, il/elle se trouve
    liste.slice().forEach(function (v) {
      if (!/\S\/\S/.test(v)) return;
      var teile = v.split(" ");
      var max = 1;
      teile.forEach(function (t) { if (t.indexOf("/") !== -1) max = Math.max(max, t.split("/").length); });
      for (var k = 0; k < max; k++) {
        add(teile.map(function (t) {
          if (t.indexOf("/") === -1) return t;
          var alt = t.split("/");
          return alt[Math.min(k, alt.length - 1)];
        }).join(" "));
      }
    });

    // bestimmter oder unbestimmter Artikel: beides gilt
    liste.slice().forEach(function (v) {
      var m = v.match(/^(le|la|un|une) (.+)$/);
      if (!m) return;
      var vokal = /^[aeiouyhâàéèêëîïôœû]/i.test(m[2]) && !/^(héro|haut|hand|hasard)/i.test(m[2]); // h aspiré: le héros
      var tausch = { le: "un", un: vokal ? "l'" : "le", la: "une", une: vokal ? "l'" : "la" }[m[1]];
      add(tausch === "l'" ? "l'" + m[2] : tausch + " " + m[2]);
    });
    return liste;
  }

  // Englisch: "to" vor Verben und sb./sth. dürfen fehlen; "a / b" = beide gelten
  function antwortenVonEn(en) {
    var liste = [];
    function add(v) {
      v = String(v).replace(/\s+/g, " ").trim();
      if (v && liste.indexOf(v) === -1) liste.push(v);
    }
    var basis = sauber(en);
    if (basis.indexOf(" / ") !== -1) basis.split(" / ").forEach(add);
    else add(basis);
    liste.slice().forEach(function (v) {
      var ohne = v.replace(/(^|\s)(sb\.|sth\.|sb\.'s)(?=\s|$)/g, " ").replace(/\s+/g, " ").trim();
      if (ohne !== v) add(ohne);
    });
    liste.slice().forEach(function (v) {
      if (/^to /.test(v)) add(v.replace(/^to /, ""));
      var m = v.match(/^(?:to )?(\w+), (\w+), (\w+)$/); // to shoot, shot, shot → auch nur "shoot"
      if (m) { add(m[1]); add("to " + m[1]); }
    });
    liste.slice().forEach(function (v) { if (/\.\.\./.test(v)) add(v.replace(/\s*\.\.\.\s*/g, " ")); });
    return liste;
  }

  function ablenker(richtig, kandidaten, rnd, anzahl) {
    var gewaehlt = [];
    var pool = kandidaten.filter(function (k, i) { return k !== richtig && kandidaten.indexOf(k) === i; });
    while (gewaehlt.length < anzahl && pool.length) {
      var i = Math.floor(rnd() * pool.length);
      gewaehlt.push(pool.splice(i, 1)[0]);
    }
    return gewaehlt;
  }

  // Richtige Antwort an eine feste, aber "zufällige" Stelle
  function mische(richtig, falsche, rnd) {
    var pos = Math.floor(rnd() * (falsche.length + 1));
    var opt = falsche.slice();
    opt.splice(pos, 0, richtig);
    return { optionen: opt, richtig: pos };
  }

  root.addVokabeln = function (gruppe) {
    var sp = SPRACHEN[gruppe.sprache || "fr"];
    var en = sp.lang === "en";
    if (!POOL[sp.lang]) POOL[sp.lang] = [];
    var rnd = zufall(gruppe.id);
    var woerter = gruppe.woerter.map(function (w) {
      var nurAuswahl = w[0].charAt(0) === "*";
      return { fr: nurAuswahl ? w[0].slice(1) : w[0], de: w[1], nurAuswahl: nurAuswahl };
    });
    var deListe = woerter.map(function (w) { return w.de; });
    var frListe = woerter.map(function (w) { return w.fr; });
    var fragen = [];

    // Teil 1: Fremdsprache → Deutsch ankreuzen
    woerter.forEach(function (w) {
      var falsche = ablenker(w.de, deListe, rnd, 3);
      if (falsche.length < 3) falsche = falsche.concat(ablenker(w.de, POOL[sp.lang].filter(function (p) { return falsche.indexOf(p) === -1; }), rnd, 3 - falsche.length));
      var m = mische(esc(w.de), falsche.map(esc), rnd);
      fragen.push({
        typ: "auswahl", sprache: sp.lang,
        frage: 'Was heißt <b lang="' + sp.lang + '">' + esc(w.fr) + "</b>?",
        optionen: m.optionen, richtig: m.richtig, regel: 0,
        erklaerung: '<span lang="' + sp.lang + '">' + esc(w.fr) + "</span> = " + esc(w.de),
        vorlesen: { vorher: sprechText(w.fr), nachher: null }
      });
    });

    // Teil 2: Deutsch → Fremdsprache schreiben
    woerter.forEach(function (w) {
      var nomen = !en && istNomen(w.fr);
      if (w.nurAuswahl) {
        var m = mische(esc(w.fr), ablenker(w.fr, frListe, rnd, 3).map(esc), rnd);
        fragen.push({
          typ: "auswahl", sprache: sp.lang,
          frage: "Wie heißt <b>" + esc(w.de) + "</b> auf " + sp.name + "?",
          optionen: m.optionen, richtig: m.richtig, regel: 1,
          erklaerung: esc(w.de) + ' = <span lang="' + sp.lang + '">' + esc(w.fr) + "</span>",
          vorlesen: { vorher: null, nachher: sprechText(w.fr) }
        });
        return;
      }
      fragen.push({
        typ: "eingabe", sprache: sp.lang,
        frage: "Wie heißt <b>" + esc(w.de) + "</b> auf " + sp.name + "?" + (nomen ? " <i>(mit Artikel)</i>" : ""),
        antworten: en ? antwortenVonEn(w.fr) : antwortenVon(w.fr), regel: nomen ? 2 : 1,
        anzeige: w.fr,
        erklaerung: esc(w.de) + ' = <span lang="' + sp.lang + '">' + esc(w.fr) + "</span>",
        vorlesen: { vorher: null, nachher: sprechText(w.fr) }
      });
    });

    POOL[sp.lang] = POOL[sp.lang].concat(deListe);

    var regelnEn = [
      { titel: "Aufwärmen: ankreuzen", text: "Zuerst siehst du das englische Wort und kreuzt die deutsche Bedeutung an. Tipp: Drück auf 🔊 und sprich das Wort laut mit." },
      { titel: "Selbst schreiben", text: "Dann schreibst du das englische Wort selbst. Achte auf die Rechtschreibung. „to“ vor Verben und „sb./sth.“ darfst du weglassen." },
      { titel: "Britisch oder amerikanisch", text: "Wo es zwei Schreibweisen gibt (jewellery / jewelry), zählen beide. Im Buch steht BE für britisches und AE für amerikanisches Englisch." }
    ];
    var regelnFr = [
      { titel: "Aufwärmen: ankreuzen", text: "Zuerst siehst du das französische Wort und kreuzt die deutsche Bedeutung an. Tipp: Drück auf 🔊 und sprich das Wort laut mit." },
      { titel: "Selbst schreiben", text: "Dann schreibst du das französische Wort selbst. Akzente zählen: Fehlt nur ein Akzent, gibt es die Hälfte. Die Knöpfe unter dem Feld helfen dir bei é, è, ç …" },
      { titel: "Nomen immer mit Artikel lernen", text: "Bei Nomen schreibst du den Artikel dazu (le/la/l'/un/une). Das Geschlecht musst du in der Klassenarbeit wissen. Im Buch: blau = männlich, rot = weiblich." }
    ];

    root.addTest({
      id: sp.testPrefix + gruppe.id.replace(/^(fr|en)-/, ""),
      fach: sp.fach,
      titel: "Vokabeln: " + gruppe.titel,
      beschreibung: (gruppe.beschreibung ? gruppe.beschreibung + " " : "") + woerter.length + " Wörter. Pro Runde " + Math.min(RUNDE, woerter.length) + " Wörter: erst ankreuzen, dann selbst schreiben.",
      quelle: gruppe.quelle || "buch",
      quellenangabe: gruppe.quellenangabe || sp.buch + gruppe.seite,
      kapitel: gruppe.kapitel,
      art: "uebung",
      vokabeln: { anzahl: woerter.length, runde: RUNDE },
      woerter: woerter,
      sprache: sp.lang,
      regeln: en ? regelnEn : regelnFr,
      spickzettel: [{ titel: "Alle Wörter", punkte: woerter.map(function (w) { return '<span lang="' + sp.lang + '">' + esc(w.fr) + "</span> – " + esc(w.de); }) }],
      fragen: fragen
    });
  };

  root.Vokabeln = { antwortenVon: antwortenVon, antwortenVonEn: antwortenVonEn, sprechText: sprechText, istNomen: istNomen, RUNDE: RUNDE };
})(typeof window !== "undefined" ? window : this);
