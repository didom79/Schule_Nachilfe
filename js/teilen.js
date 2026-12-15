/*
 * "An Papa senden": Yahyas Stand als Link verschicken (Driss' Wunsch, 15.12.2026).
 * Kein Server: Der ganze Stand steckt (gepackt) im Teil hinter dem # der Adresse.
 * Dieser Teil wird nie an GitHub Pages geschickt, er bleibt zwischen Handy, WhatsApp und Papas Handy.
 * Papas Handy speichert nur den zuletzt geöffneten Stand (lern-papa-v1), seine eigenen Daten bleiben unberührt.
 * Rein rechnende Teile prüfen: node tools/check-teilen.js
 */
(function (root) {
  "use strict";

  var PAPA_KEY = "lern-papa-v1";         // auf Papas Gerät: zuletzt empfangener Stand
  var GESENDET_KEY = "lern-gesendet-v1"; // auf Yahyas Gerät: wann zuletzt geschickt
  var VERLAUF_TAGE = 14;

  function zwei(n) { return (n < 10 ? "0" : "") + n; }
  function tagKey(d) { return d.getFullYear() + "-" + zwei(d.getMonth() + 1) + "-" + zwei(d.getDate()); }

  // Nur das, was die Eltern-Übersicht braucht
  function paket(daten, jetzt) {
    var z = daten.z || {};
    var grenze = new Date(jetzt.getTime()); grenze.setDate(grenze.getDate() - VERLAUF_TAGE);
    var gKey = tagKey(grenze);
    var verlauf = {};
    Object.keys(z.verlauf || {}).forEach(function (k) { if (k > gKey) verlauf[k] = z.verlauf[k]; });
    var fort = {};
    Object.keys(daten.fortschritt || {}).forEach(function (id) {
      var p = daten.fortschritt[id];
      fort[id] = { best: p.best, letzte: p.letzte, versuche: p.versuche, datum: p.datum };
    });
    var heute = tagKey(jetzt);
    return {
      v: 1,
      name: daten.name || "",
      gesendet: jetzt.toISOString(),
      z: {
        xp: z.xp || 0,
        serie: z.serie || {},
        abzeichen: z.abzeichen || {},
        faecher: z.faecher || {},
        fehlerAusgebuegelt: z.fehlerAusgebuegelt || 0,
        fehler: z.fehler || {},
        verlauf: verlauf
      },
      fortschritt: fort,
      arbeiten: (daten.arbeiten || []).filter(function (a) { return a.datum && a.datum >= heute; })
        .map(function (a) { return { fach: a.fach, titel: a.titel, datum: a.datum }; })
    };
  }

  /* ---------- Text <-> Bytes <-> base64url ---------- */

  function zuBytes(text) { return new TextEncoder().encode(text); }
  function ausBytes(bytes) { return new TextDecoder().decode(bytes); }

  function b64url(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function ausB64url(text) {
    var s = atob(String(text).replace(/-/g, "+").replace(/_/g, "/"));
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }

  function durchStrom(bytes, strom) {
    var s = new Blob([bytes]).stream().pipeThrough(strom);
    return new Response(s).arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }

  var kannPacken = typeof CompressionStream !== "undefined" && typeof DecompressionStream !== "undefined" &&
    typeof Blob !== "undefined" && typeof Response !== "undefined";

  // "z…" = gepackt (deflate), "j…" = ungepackt (älterer Browser)
  function kodieren(obj) {
    var bytes = zuBytes(JSON.stringify(obj));
    if (!kannPacken) return Promise.resolve("j" + b64url(bytes));
    return durchStrom(bytes, new CompressionStream("deflate-raw"))
      .then(function (z) { return "z" + b64url(z); })
      .catch(function () { return "j" + b64url(bytes); });
  }

  function dekodieren(text) {
    return Promise.resolve().then(function () {
      var art = String(text).charAt(0);
      var bytes = ausB64url(String(text).slice(1));
      if (art === "j") return bytes;
      if (art === "z") return durchStrom(bytes, new DecompressionStream("deflate-raw"));
      throw new Error("unbekanntes Format");
    }).then(function (bytes) {
      var obj = JSON.parse(ausBytes(bytes));
      if (!obj || obj.v !== 1 || !obj.z) throw new Error("kein Lernstand");
      return obj;
    });
  }

  /* ---------- Erinnerung (sonntags) ---------- */

  // Sonntags erinnern, wenn an diesem Sonntag noch nicht geschickt.
  // Außerdem jeden Tag, wenn der letzte Versand mehr als 7 Tage her ist (oder nie war) und schon geübt wurde.
  function sollErinnern(zuletztKey, jetzt, hatGeuebt) {
    if (!hatGeuebt) return false;
    var heute = tagKey(jetzt);
    if (zuletztKey === heute) return false;
    if (jetzt.getDay() === 0) return true;
    if (!zuletztKey) return false;
    var p = zuletztKey.split("-");
    var dann = new Date(+p[0], +p[1] - 1, +p[2]);
    var tage = Math.round((Date.UTC(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate()) -
      Date.UTC(dann.getFullYear(), dann.getMonth(), dann.getDate())) / 86400000);
    return tage > 7;
  }

  /* ---------- Speicher ---------- */

  function lese(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }
  function schreibe(key, wert) {
    try { localStorage.setItem(key, JSON.stringify(wert)); } catch (e) { /* privat-Modus */ }
  }

  root.Teilen = {
    paket: paket,
    kodieren: kodieren,
    dekodieren: dekodieren,
    sollErinnern: sollErinnern,
    tagKey: tagKey,
    ladePapa: function () { return lese(PAPA_KEY); },
    speicherePapa: function (obj) { schreibe(PAPA_KEY, obj); },
    zuletztGesendet: function () { return lese(GESENDET_KEY); },
    merkeGesendet: function (jetzt) { schreibe(GESENDET_KEY, tagKey(jetzt)); }
  };
})(typeof window !== "undefined" ? window : this);
