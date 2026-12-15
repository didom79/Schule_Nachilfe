/*
 * Planung: Klassenarbeiten (Termin, Kapitel, Countdown, Tagesvorschlag),
 * aktuelles Kapitel je Fach, abgehakte Baupläne und "Weitermachen, wo ich war".
 * Gespeichert nur auf dem Gerät (localStorage). Rechen-Funktionen sind rein:
 * node tools/check-plan.js
 */
(function (root) {
  "use strict";

  var PLAN_KEY = "lern-plan-v1";
  var WEITER_KEY = "lern-weiter-v1";
  var WEITER_TAGE = 7;

  function zwei(n) { return (n < 10 ? "0" : "") + n; }
  function tagKey(d) { return d.getFullYear() + "-" + zwei(d.getMonth() + 1) + "-" + zwei(d.getDate()); }
  function ausKey(key) { var p = String(key).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }

  function tageBis(datumKey, heute) {
    var a = ausKey(tagKey(heute)), b = ausKey(datumKey);
    return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
      Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
  }

  function countdownText(tage) {
    if (tage < 0) return "vorbei";
    if (tage === 0) return "heute";
    if (tage === 1) return "morgen";
    return "in " + tage + " Tagen";
  }

  /* ---------- Speicher ---------- */

  function speicher() {
    try { return typeof localStorage !== "undefined" ? localStorage : null; } catch (e) { return null; }
  }

  function leererPlan() { return { aktuell: {}, arbeiten: [], bauplaene: {} }; }

  function laden() {
    var s = speicher();
    var p = null;
    try { p = s && JSON.parse(s.getItem(PLAN_KEY)); } catch (e) { p = null; }
    var leer = leererPlan();
    if (!p || typeof p !== "object") return leer;
    return { aktuell: p.aktuell || {}, arbeiten: p.arbeiten || [], bauplaene: p.bauplaene || {} };
  }

  function speichern(plan) {
    var s = speicher();
    if (s) try { s.setItem(PLAN_KEY, JSON.stringify(plan)); } catch (e) { /* voll oder privat */ }
  }

  function neueId() { return "a" + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36); }

  /* ---------- Klassenarbeiten ---------- */

  // Kommende Arbeiten (heute oder später), nach Datum sortiert
  function kommendeArbeiten(plan, heute) {
    return plan.arbeiten.filter(function (a) { return a.datum && tageBis(a.datum, heute) >= 0; })
      .sort(function (a, b) { return a.datum < b.datum ? -1 : a.datum > b.datum ? 1 : 0; });
  }

  function testsZuKapiteln(kapitelIds, tests) {
    return tests.filter(function (t) { return t.kapitel && kapitelIds.indexOf(t.kapitel) !== -1; });
  }

  /*
   * Test für heute: noch nie gemacht vor schwachem Ergebnis; bei Gleichstand der,
   * der am längsten nicht geübt wurde. Heute schon geübte Tests kommen zuletzt.
   */
  function tagesVorschlag(arbeit, tests, fortschritt, heute) {
    var kandidaten = testsZuKapiteln(arbeit.kapitel || [], tests);
    if (!kandidaten.length) return null;
    var heuteKey = tagKey(heute);
    function wert(t) {
      var p = fortschritt[t.id];
      if (!p) return { heute: 0, best: -1, datum: "" };
      var d = p.datum ? tagKey(new Date(p.datum)) : "";
      return { heute: d === heuteKey ? 1 : 0, best: p.best || 0, datum: d };
    }
    var sortiert = kandidaten.slice().sort(function (a, b) {
      var wa = wert(a), wb = wert(b);
      if (wa.heute !== wb.heute) return wa.heute - wb.heute;
      if (wa.best !== wb.best) return wa.best - wb.best;
      return wa.datum < wb.datum ? -1 : wa.datum > wb.datum ? 1 : 0;
    });
    var t = sortiert[0];
    var p = fortschritt[t.id];
    var erledigt = !!(p && p.datum && tagKey(new Date(p.datum)) === heuteKey);
    return { test: t, erledigt: erledigt };
  }

  // Bereitschaft: Anteil der Tests der Arbeit mit Bestergebnis >= 80 %
  function bereitschaft(arbeit, tests, fortschritt) {
    var liste = testsZuKapiteln(arbeit.kapitel || [], tests);
    if (!liste.length) return null;
    var gut = liste.filter(function (t) { return fortschritt[t.id] && fortschritt[t.id].best >= 80; }).length;
    return { gut: gut, gesamt: liste.length, prozent: Math.round(gut / liste.length * 100) };
  }

  /* ---------- Weitermachen ---------- */

  function ladeWeiter() {
    var s = speicher();
    var w = null;
    try { w = s && JSON.parse(s.getItem(WEITER_KEY)); } catch (e) { w = null; }
    if (!w || typeof w !== "object") w = {};
    if (!w.quizze || typeof w.quizze !== "object") w.quizze = {};
    return w;
  }

  function speichereWeiter(w) {
    var s = speicher();
    if (s) try { s.setItem(WEITER_KEY, JSON.stringify(w)); } catch (e) { /* egal */ }
  }

  // Letzte Seite merken (die Startseite zählt nicht)
  function merkeOrt(hash, zeit) {
    if (!hash || hash === "#/" || hash === "#") return;
    var w = ladeWeiter();
    w.hash = hash;
    w.zeit = zeit;
    speichereWeiter(w);
  }

  function ladeOrt() {
    var w = ladeWeiter();
    return w.hash ? { hash: w.hash, zeit: w.zeit || 0, quiz: w.quizze[w.hash] || null } : null;
  }

  // Stand eines angefangenen Tests je Seite (höchstens 6 merken, älteste fliegen raus)
  function setzeQuizStand(hash, stand, zeit) {
    var w = ladeWeiter();
    if (stand) {
      stand.zeit = zeit;
      w.quizze[hash] = stand;
      var keys = Object.keys(w.quizze).sort(function (a, b) { return (w.quizze[b].zeit || 0) - (w.quizze[a].zeit || 0); });
      keys.slice(6).forEach(function (k) { delete w.quizze[k]; });
    } else {
      delete w.quizze[hash];
    }
    speichereWeiter(w);
  }

  function ladeQuizStand(hash) {
    return ladeWeiter().quizze[hash] || null;
  }

  // Soll die App beim Öffnen direkt dorthin springen?
  function sprungZiel(ort, jetzt) {
    if (!ort || !ort.hash || ort.hash === "#/" || ort.hash === "#") return null;
    var alter = (jetzt - (ort.zeit || 0)) / 86400000;
    return alter <= WEITER_TAGE ? ort.hash : null;
  }

  var Plan = {
    PLAN_KEY: PLAN_KEY,
    WEITER_KEY: WEITER_KEY,
    WEITER_TAGE: WEITER_TAGE,
    tagKey: tagKey,
    tageBis: tageBis,
    countdownText: countdownText,
    leererPlan: leererPlan,
    laden: laden,
    speichern: speichern,
    neueId: neueId,
    kommendeArbeiten: kommendeArbeiten,
    testsZuKapiteln: testsZuKapiteln,
    tagesVorschlag: tagesVorschlag,
    bereitschaft: bereitschaft,
    merkeOrt: merkeOrt,
    ladeOrt: ladeOrt,
    setzeQuizStand: setzeQuizStand,
    ladeQuizStand: ladeQuizStand,
    sprungZiel: sprungZiel
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Plan;
  else root.Plan = Plan;
})(typeof window !== "undefined" ? window : this);
