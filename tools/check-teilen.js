#!/usr/bin/env node
/* Prüft "An Papa senden" (js/teilen.js) und die englischen Vokabel-Antworten. Aufruf: node tools/check-teilen.js */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var assert = require("assert");

var root = path.join(__dirname, "..");
var ctx = { console: console, TextEncoder: TextEncoder, TextDecoder: TextDecoder, btoa: btoa, atob: atob, Blob: Blob, Response: Response,
  CompressionStream: global.CompressionStream, DecompressionStream: global.DecompressionStream, Uint8Array: Uint8Array };
ctx.window = ctx;
vm.createContext(ctx);
["js/teilen.js", "js/registry.js", "js/vokabeln.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
});
var T = ctx.Teilen;
var proben = [];
function pruefe(name, fn) { proben.push({ name: name, fn: fn }); }

var jetzt = new Date(2026, 11, 20, 18, 30); // Sonntag, 20.12.2026
var daten = {
  name: "Yahya",
  z: { xp: 420, serie: { tage: 3, beste: 5, letzterTag: "2026-12-20", joker: [] }, abzeichen: { "erster-test": "2026-12-15" },
    faecher: { englisch: 1 }, fehlerAusgebuegelt: 2, fehler: { "englisch-u2-if3#0": { falsch: 1 } },
    verlauf: { "2026-11-01": { tests: 1, richtig: 5, fragen: 10 }, "2026-12-19": { tests: 2, richtig: 15, fragen: 20 } } },
  fortschritt: { "englisch-u2-if3": { best: 80, letzte: 70, versuche: 2, datum: "2026-12-19T10:00:00Z", extra: "weg" } },
  arbeiten: [{ id: "a1", fach: "englisch", titel: "Englisch-Arbeit", datum: "2027-01-11", kapitel: ["e-2"] },
    { id: "a0", fach: "mathe", titel: "Alt", datum: "2026-11-02", kapitel: [] }]
};

pruefe("Paket: nur 14 Tage Verlauf, nur kommende Arbeiten, nur nötige Felder", function () {
  var p = T.paket(daten, jetzt);
  assert.strictEqual(p.v, 1);
  assert.deepStrictEqual(Object.keys(p.z.verlauf), ["2026-12-19"]);
  assert.strictEqual(p.arbeiten.length, 1);
  assert.strictEqual(p.arbeiten[0].kapitel, undefined);
  assert.strictEqual(p.fortschritt["englisch-u2-if3"].extra, undefined);
  assert.strictEqual(p.z.xp, 420);
});

pruefe("Kodieren und Dekodieren ergibt denselben Stand (mit Umlauten)", function () {
  var p = T.paket(Object.assign({}, daten, { name: "Yahya Ölçek" }), jetzt);
  return T.kodieren(p).then(function (code) {
    assert.ok(/^[zj][A-Za-z0-9_-]+$/.test(code), "nur URL-sichere Zeichen");
    return T.dekodieren(code);
  }).then(function (zurueck) {
    assert.deepStrictEqual(JSON.parse(JSON.stringify(zurueck)), JSON.parse(JSON.stringify(p)));
  });
});

pruefe("Kaputter Link wird abgelehnt", function () {
  return T.dekodieren("zKAPUTT").then(function () { throw new Error("hätte fehlschlagen müssen"); }, function () {});
});

pruefe("Erinnerung: sonntags, aber nicht doppelt; nach 7 Tagen auch werktags", function () {
  assert.strictEqual(T.sollErinnern(null, jetzt, true), true);
  assert.strictEqual(T.sollErinnern("2026-12-20", jetzt, true), false);
  assert.strictEqual(T.sollErinnern(null, jetzt, false), false);
  var dienstag = new Date(2026, 11, 22);
  assert.strictEqual(T.sollErinnern("2026-12-20", dienstag, true), false);
  assert.strictEqual(T.sollErinnern("2026-12-13", dienstag, true), true);
  assert.strictEqual(T.sollErinnern(null, dienstag, true), false);
});

pruefe("Englische Vokabeln: to, sb./sth., Varianten", function () {
  var a = ctx.Vokabeln.antwortenVonEn;
  function hat(en, eingabe) { assert.ok(a(en).indexOf(eingabe) !== -1, en + " → " + eingabe + " fehlt in " + JSON.stringify(a(en))); }
  hat("to recommend sth. (to sb.)", "recommend");
  hat("to recommend sth. (to sb.)", "to recommend");
  hat("jewellery / jewelry", "jewelry");
  hat("jewellery / jewelry", "jewellery");
  hat("to shoot, shot, shot", "shoot");
  hat("to stand up (for/against sth./sb.)", "stand up");
  hat("kinda (= kind of)", "kinda");
  hat("both … and …", "both and");
  hat("to call sb. names", "call names");
});

(async function () {
  var ok = 0;
  for (var i = 0; i < proben.length; i++) {
    try { await proben[i].fn(); console.log("✓ " + proben[i].name); ok++; }
    catch (e) { console.error("✗ " + proben[i].name + "\n  " + e.message); }
  }
  console.log("\n" + ok + " von " + proben.length + " Prüfungen bestanden.");
  if (ok !== proben.length) process.exit(1);
})();
