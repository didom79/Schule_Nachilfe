/*
 * Checklisten-Erkennung: gleicht den erkannten Text einer fotografierten Checkliste
 * mit den Kapiteln des Schulbuchs ab (content/kapitel.js).
 * Rein und ohne Browser prüfbar: node tools/check-erkennung.js
 */
(function (root) {
  "use strict";

  var STOPP = ("und oder der die das den dem des ein eine einen einem einer eines im in ins zu zum zur mit von vom " +
    "auf aus bei fur fuer nach uber ueber unter an am als auch wie was wer ich du er sie es wir ihr ist sind " +
    "fit kann kannst konnen koennen soll sollst sollte muss musst bitte seite s kapitel thema themen " +
    "the and of a an to in on for about with at by is are be you your i can").split(" ");

  function normalisiere(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function woerter(text) {
    return normalisiere(text).split(" ").filter(function (w) { return w.length >= 2 && STOPP.indexOf(w) === -1; });
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = [], cur = [];
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  // Passt ein Suchwort zu einem Wort aus dem Text? Erlaubt Endungen (binomische/binomischen)
  // und kleine Lesefehler der Texterkennung.
  function passt(such, wort) {
    if (such === wort) return true;
    if (such.length >= 5 && wort.length >= 5) {
      var stamm = Math.max(5, such.length - 2);
      if (wort.slice(0, stamm) === such.slice(0, stamm)) return true;
      // zusammengesetzte Wörter: "kurzgeschichten" enthält "geschichte"
      if (such.length >= 6 && wort.indexOf(such.slice(0, such.length - 1)) !== -1) return true;
    }
    var erlaubt = such.length >= 9 ? 2 : such.length >= 5 ? 1 : 0;
    return erlaubt > 0 && Math.abs(such.length - wort.length) <= erlaubt && levenshtein(such, wort) <= erlaubt;
  }

  function enthaelt(textWoerter, such) {
    for (var i = 0; i < textWoerter.length; i++) if (passt(such, textWoerter[i])) return true;
    return false;
  }

  function suchPhrasen(kap) {
    var liste = [];
    kap.titel.split(/[–—-]\s/).forEach(function (t) { liste.push(t); });
    (kap.abschnitte || []).forEach(function (a) { liste.push(a); });
    (kap.stichwoerter || []).forEach(function (s) { liste.push(s); });
    return liste;
  }

  /*
   * text: erkannter Text der Checkliste
   * kapitelListe: KAPITEL[fach].kapitel
   * Ergebnis: [{ kapitel, punkte, treffer: [Phrase, …], vorschlag: bool }] nach Punkten sortiert (nur Treffer)
   */
  function abgleichen(text, kapitelListe) {
    var tw = woerter(text);
    var gesehen = {};
    var ergebnis = (kapitelListe || []).map(function (kap) {
      var punkte = 0, treffer = [];
      suchPhrasen(kap).forEach(function (phrase) {
        var w = woerter(phrase);
        if (!w.length) return;
        var alle = w.every(function (x) { return enthaelt(tw, x); });
        if (alle) {
          var key = kap.id + "|" + w.join(" ");
          if (gesehen[key]) return;
          gesehen[key] = true;
          punkte += w.length;
          treffer.push(phrase);
        }
      });
      return { kapitel: kap, punkte: punkte, treffer: treffer };
    }).filter(function (e) { return e.punkte > 0; });

    ergebnis.sort(function (a, b) { return b.punkte - a.punkte; });
    var best = ergebnis.length ? ergebnis[0].punkte : 0;
    ergebnis.forEach(function (e) { e.vorschlag = e.punkte >= 3 || (e.punkte >= 2 && e.punkte >= best * 0.35); });
    return ergebnis;
  }

  var Erkennung = { normalisiere: normalisiere, woerter: woerter, passt: passt, abgleichen: abgleichen, levenshtein: levenshtein };
  if (typeof module !== "undefined" && module.exports) module.exports = Erkennung;
  else root.Erkennung = Erkennung;
})(typeof window !== "undefined" ? window : this);
