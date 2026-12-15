/*
 * Motivation: Punkte (XP), Level, Lern-Serie mit Joker, Abzeichen und Einstellungen.
 * Alles wird nur auf dem Gerät gespeichert (localStorage), kein Konto.
 * Die Rechen-Funktionen sind "rein" (bekommen Zustand + Datum) und lassen sich mit
 * node tools/check-spiel.js prüfen.
 */
(function (root) {
  "use strict";

  var SPIEL_KEY = "lern-spiel-v1";
  var EINST_KEY = "lern-einstellungen-v1";

  /* ---------- Regeln ---------- */

  var XP_PRO_RICHTIG = 10;
  var XP_BONUS_PERFEKT = 20;

  var LEVEL = [
    { name: "Anfänger", ab: 0 },
    { name: "Lehrling", ab: 100 },
    { name: "Entdecker", ab: 250 },
    { name: "Kenner", ab: 500 },
    { name: "Könner", ab: 850 },
    { name: "Profi", ab: 1300 },
    { name: "Experte", ab: 1900 },
    { name: "Meister", ab: 2700 },
    { name: "Legende", ab: 3700 }
  ];

  var ABZEICHEN = [
    { id: "erster-test", icon: "🚀", name: "Losgelegt", text: "Den ersten Test geschafft" },
    { id: "serie-3", icon: "🔥", name: "Am Ball", text: "3 Tage am Stück geübt" },
    { id: "serie-7", icon: "⚡", name: "Eine Woche stark", text: "7 Tage am Stück geübt" },
    { id: "serie-30", icon: "👑", name: "Unaufhaltsam", text: "30 Tage am Stück geübt" },
    { id: "perfekt", icon: "🏆", name: "Volltreffer", text: "Einen ganzen Test mit 100 % geschafft" },
    { id: "alle-faecher", icon: "🌍", name: "Allrounder", text: "Jedes Fach mindestens einmal geübt" },
    { id: "fehler-10", icon: "🛠️", name: "Fehler-Killer", text: "10 Fragen aus „Meine Fehler“ ausgebügelt" }
  ];

  var FARBEN = [
    { id: "blau", name: "Blau", wert: "#2b59c3" },
    { id: "lila", name: "Lila", wert: "#7b3fa0" },
    { id: "gruen", name: "Grün", wert: "#1f7a4d" },
    { id: "orange", name: "Orange", wert: "#c8550f" },
    { id: "pink", name: "Pink", wert: "#c2185b" },
    { id: "tuerkis", name: "Türkis", wert: "#00838f" }
  ];

  var STANDARD_EINST = { name: "Yahya", farbe: "blau", thema: "auto", toene: false };

  /* ---------- Datum (Ortszeit) ---------- */

  function zwei(n) { return (n < 10 ? "0" : "") + n; }

  function tagKey(d) {
    return d.getFullYear() + "-" + zwei(d.getMonth() + 1) + "-" + zwei(d.getDate());
  }

  function ausKey(key) {
    var p = key.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function tageZwischen(vonKey, bisKey) {
    var a = ausKey(vonKey), b = ausKey(bisKey);
    return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
      Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
  }

  function plusTage(key, n) {
    var d = ausKey(key);
    d.setDate(d.getDate() + n);
    return tagKey(d);
  }

  // Woche = Montag des Tages (für "1 Joker pro Woche")
  function wocheVon(key) {
    var d = ausKey(key);
    var wt = (d.getDay() + 6) % 7; // Mo = 0
    d.setDate(d.getDate() - wt);
    return tagKey(d);
  }

  /* ---------- Zustand ---------- */

  function leererZustand() {
    return {
      xp: 0,
      serie: { tage: 0, beste: 0, letzterTag: null, joker: [] },
      abzeichen: {},
      faecher: {},
      fehlerAusgebuegelt: 0,
      fehler: {},
      verlauf: {}
    };
  }

  function normalisiereZustand(z) {
    var leer = leererZustand();
    z = z || {};
    return {
      xp: z.xp || 0,
      serie: Object.assign({}, leer.serie, z.serie || {}),
      abzeichen: z.abzeichen || {},
      faecher: z.faecher || {},
      fehlerAusgebuegelt: z.fehlerAusgebuegelt || 0,
      fehler: z.fehler || {},
      verlauf: z.verlauf || {}
    };
  }

  /* ---------- Level ---------- */

  function levelInfo(xp) {
    var i = 0;
    while (i + 1 < LEVEL.length && xp >= LEVEL[i + 1].ab) i++;
    var naechstes = LEVEL[i + 1];
    var prozent = naechstes ? Math.round(((xp - LEVEL[i].ab) / (naechstes.ab - LEVEL[i].ab)) * 100) : 100;
    return {
      nr: i + 1,
      name: LEVEL[i].name,
      xp: xp,
      ab: LEVEL[i].ab,
      bis: naechstes ? naechstes.ab : null,
      naechsterName: naechstes ? naechstes.name : null,
      prozent: prozent
    };
  }

  /* ---------- Lern-Serie ---------- */

  function jokerFrei(serie, tagKeyVerpasst) {
    return serie.joker.indexOf(wocheVon(tagKeyVerpasst)) === -1;
  }

  // Wie steht die Serie heute (ohne etwas zu verändern)?
  function serieStatus(z, jetzt) {
    var s = z.serie;
    var heute = tagKey(jetzt);
    if (!s.letzterTag) return { tage: 0, heuteGeuebt: false, inGefahr: false, beste: s.beste };
    var d = tageZwischen(s.letzterTag, heute);
    if (d <= 0) return { tage: s.tage, heuteGeuebt: true, inGefahr: false, beste: s.beste };
    if (d === 1) return { tage: s.tage, heuteGeuebt: false, inGefahr: false, beste: s.beste };
    if (d === 2 && jokerFrei(s, plusTage(heute, -1))) {
      return { tage: s.tage, heuteGeuebt: false, inGefahr: true, beste: s.beste };
    }
    return { tage: 0, heuteGeuebt: false, inGefahr: false, beste: s.beste, gerissen: s.tage > 0 };
  }

  // Serie nach einem abgeschlossenen Test aktualisieren (verändert z)
  function serieZaehlen(z, jetzt) {
    var s = z.serie;
    var heute = tagKey(jetzt);
    var info = { jokerEingesetzt: false, verlaengert: false };
    if (!s.letzterTag) {
      s.tage = 1; info.verlaengert = true;
    } else {
      var d = tageZwischen(s.letzterTag, heute);
      if (d <= 0) {
        // heute schon gezählt
      } else if (d === 1) {
        s.tage++; info.verlaengert = true;
      } else if (d === 2 && jokerFrei(s, plusTage(heute, -1))) {
        s.joker.push(wocheVon(plusTage(heute, -1)));
        s.tage++; info.verlaengert = true; info.jokerEingesetzt = true;
      } else {
        s.tage = 1; info.verlaengert = true;
      }
    }
    if (s.joker.length > 12) s.joker = s.joker.slice(-12);
    s.letzterTag = heute;
    s.beste = Math.max(s.beste || 0, s.tage);
    info.tage = s.tage;
    return info;
  }

  /* ---------- Test abgeschlossen ---------- */

  /*
   * lauf = {
   *   fach, richtig, gesamt,
   *   vollerTest: true wenn alle Fragen des Tests (keine Fehler-Runde),
   *   wiederholung: true wenn der Test schon einmal komplett gemacht wurde oder Fehler-Runde
   * }
   * alleFaecher: Liste der Fach-IDs, die Tests haben
   */
  function testAbgeschlossen(z, lauf, jetzt, alleFaecher) {
    var levelVorher = levelInfo(z.xp);

    var xp = lauf.richtig * XP_PRO_RICHTIG;
    var perfekt = lauf.vollerTest && lauf.richtig === lauf.gesamt && lauf.gesamt > 0;
    if (perfekt) xp += XP_BONUS_PERFEKT;
    if (lauf.wiederholung) xp = Math.ceil(xp / 2);
    z.xp += xp;

    if (lauf.fach) z.faecher[lauf.fach] = (z.faecher[lauf.fach] || 0) + 1;

    // Verlauf pro Tag (für die Eltern-Übersicht), die letzten 60 Tage
    var heute = tagKey(jetzt);
    var v = z.verlauf[heute] || { tests: 0, richtig: 0, fragen: 0, xp: 0 };
    v.tests++; v.richtig += lauf.richtig; v.fragen += lauf.gesamt; v.xp += xp;
    z.verlauf[heute] = v;
    Object.keys(z.verlauf).sort().slice(0, -60).forEach(function (k) { delete z.verlauf[k]; });

    var serie = serieZaehlen(z, jetzt);

    var neue = [];
    function gib(id, bedingung) {
      if (bedingung && !z.abzeichen[id]) {
        z.abzeichen[id] = tagKey(jetzt);
        neue.push(ABZEICHEN.filter(function (a) { return a.id === id; })[0]);
      }
    }
    gib("erster-test", true);
    gib("serie-3", z.serie.tage >= 3);
    gib("serie-7", z.serie.tage >= 7);
    gib("serie-30", z.serie.tage >= 30);
    gib("perfekt", perfekt);
    gib("alle-faecher", (alleFaecher || []).length > 0 && alleFaecher.every(function (f) { return z.faecher[f]; }));
    gib("fehler-10", z.fehlerAusgebuegelt >= 10);

    var levelNachher = levelInfo(z.xp);
    return {
      xp: xp,
      perfekt: perfekt,
      levelVorher: levelVorher,
      levelNachher: levelNachher,
      levelAufstieg: levelNachher.nr > levelVorher.nr,
      neueAbzeichen: neue,
      serie: serie
    };
  }

  /* ---------- Meine Fehler ---------- */

  /*
   * Jede falsch beantwortete Frage kommt in "Meine Fehler" (Schlüssel "testId#index").
   * Sie verschwindet erst, wenn sie an 2 verschiedenen Tagen richtig beantwortet wurde.
   * Eine neue falsche Antwort setzt die richtigen Tage wieder auf null.
   */
  var FEHLER_TAGE_NOETIG = 2;

  function antwortGemerkt(z, key, richtig, jetzt) {
    var heute = tagKey(jetzt);
    var eintrag = z.fehler[key];
    if (!richtig) {
      z.fehler[key] = { seit: eintrag ? eintrag.seit : heute, tage: [] };
      return { neu: !eintrag, entfernt: false };
    }
    if (!eintrag) return { neu: false, entfernt: false };
    if (eintrag.tage.indexOf(heute) === -1) eintrag.tage.push(heute);
    if (eintrag.tage.length >= FEHLER_TAGE_NOETIG) {
      delete z.fehler[key];
      z.fehlerAusgebuegelt++;
      return { neu: false, entfernt: true };
    }
    return { neu: false, entfernt: false, nochTage: FEHLER_TAGE_NOETIG - eintrag.tage.length, heuteSchon: true };
  }

  /* ---------- Speicher ---------- */

  function lese(key) {
    try { return JSON.parse(root.localStorage.getItem(key)); } catch (e) { return null; }
  }
  function schreibe(key, wert) {
    try { root.localStorage.setItem(key, JSON.stringify(wert)); } catch (e) { /* privat-Modus */ }
  }

  function ladeEinstellungen() {
    return Object.assign({}, STANDARD_EINST, lese(EINST_KEY) || {});
  }
  function speichereEinstellungen(e) { schreibe(EINST_KEY, e); }
  function farbeWert(id) {
    var f = FARBEN.filter(function (x) { return x.id === id; })[0];
    return (f || FARBEN[0]).wert;
  }

  var Spiel = {
    XP_PRO_RICHTIG: XP_PRO_RICHTIG,
    XP_BONUS_PERFEKT: XP_BONUS_PERFEKT,
    LEVEL: LEVEL,
    ABZEICHEN: ABZEICHEN,
    FARBEN: FARBEN,
    tagKey: tagKey,
    wocheVon: wocheVon,
    leererZustand: leererZustand,
    levelInfo: levelInfo,
    serieStatus: serieStatus,
    testAbgeschlossen: testAbgeschlossen,
    antwortGemerkt: antwortGemerkt,
    FEHLER_TAGE_NOETIG: FEHLER_TAGE_NOETIG,
    laden: function () { return normalisiereZustand(lese(SPIEL_KEY)); },
    speichern: function (z) { schreibe(SPIEL_KEY, z); },
    ladeEinstellungen: ladeEinstellungen,
    speichereEinstellungen: speichereEinstellungen,
    farbeWert: farbeWert
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Spiel;
  else root.Spiel = Spiel;
})(typeof window !== "undefined" ? window : this);
