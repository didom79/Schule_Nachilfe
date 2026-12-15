#!/usr/bin/env node
/* Prüft die Punkte-, Level-, Serien- und Abzeichen-Regeln. Aufruf: node tools/check-spiel.js */
"use strict";
var assert = require("assert");
var S = require("../js/spiel.js");

function tag(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 15, 0, 0); }
var alle = ["mathe", "franzoesisch"];
var ok = 0;
function test(name, fn) { fn(); ok++; console.log("✓ " + name); }

test("XP: 10 pro richtig, +20 bei 100 %", function () {
  var z = S.leererZustand();
  var r = S.testAbgeschlossen(z, { fach: "mathe", richtig: 5, gesamt: 5, vollerTest: true, wiederholung: false }, tag("2026-12-14"), alle);
  assert.strictEqual(r.xp, 70); assert.strictEqual(z.xp, 70); assert.ok(r.perfekt);
});

test("XP: Wiederholung bringt die Hälfte (aufgerundet)", function () {
  var z = S.leererZustand();
  var r = S.testAbgeschlossen(z, { fach: "mathe", richtig: 3, gesamt: 5, vollerTest: true, wiederholung: true }, tag("2026-12-14"), alle);
  assert.strictEqual(r.xp, 15);
});

test("XP: Fehler-Runde mit allen richtig bekommt keinen 100-%-Bonus", function () {
  var z = S.leererZustand();
  var r = S.testAbgeschlossen(z, { fach: "mathe", richtig: 2, gesamt: 2, vollerTest: false, wiederholung: true }, tag("2026-12-14"), alle);
  assert.strictEqual(r.xp, 10); assert.ok(!r.perfekt); assert.strictEqual(z.fehlerAusgebuegelt, 2);
});

test("Level-Grenzen", function () {
  assert.strictEqual(S.levelInfo(0).name, "Anfänger");
  assert.strictEqual(S.levelInfo(99).nr, 1);
  assert.strictEqual(S.levelInfo(100).name, "Lehrling");
  assert.strictEqual(S.levelInfo(50).prozent, 50);
  assert.strictEqual(S.levelInfo(99999).name, "Legende");
  assert.strictEqual(S.levelInfo(99999).bis, null);
});

function lauf(z, datum) {
  return S.testAbgeschlossen(z, { fach: "mathe", richtig: 1, gesamt: 2, vollerTest: true, wiederholung: false }, tag(datum), alle);
}

test("Serie: zählt einmal pro Tag und läuft über Monatsgrenzen", function () {
  var z = S.leererZustand();
  lauf(z, "2026-11-29"); lauf(z, "2026-11-29"); lauf(z, "2026-11-30"); lauf(z, "2026-12-01");
  assert.strictEqual(z.serie.tage, 3);
  assert.ok(z.abzeichen["serie-3"]);
});

test("Serie: ein verpasster Tag wird vom Wochen-Joker gerettet, ein zweiter in derselben Woche nicht", function () {
  var z = S.leererZustand();
  lauf(z, "2026-12-14"); // Mo
  var r = lauf(z, "2026-12-16"); // Di verpasst
  assert.ok(r.serie.jokerEingesetzt); assert.strictEqual(z.serie.tage, 2);
  r = lauf(z, "2026-12-18"); // Do verpasst, gleiche Woche
  assert.ok(!r.serie.jokerEingesetzt); assert.strictEqual(z.serie.tage, 1);
});

test("Serie: neue Woche, neuer Joker", function () {
  var z = S.leererZustand();
  lauf(z, "2026-12-14"); lauf(z, "2026-12-16"); // Joker Woche 14.12.
  lauf(z, "2026-12-17"); lauf(z, "2026-12-18"); lauf(z, "2026-12-19"); lauf(z, "2026-12-20");
  var r = lauf(z, "2026-12-22"); // 21.12. verpasst, neue Woche
  assert.ok(r.serie.jokerEingesetzt); assert.strictEqual(z.serie.tage, 7);
  assert.ok(z.abzeichen["serie-7"]);
});

test("Serie: zwei Tage verpasst = neu anfangen", function () {
  var z = S.leererZustand();
  lauf(z, "2026-12-14"); lauf(z, "2026-12-15");
  lauf(z, "2026-12-18");
  assert.strictEqual(z.serie.tage, 1); assert.strictEqual(z.serie.beste, 2);
});

test("Serien-Anzeige", function () {
  var z = S.leererZustand();
  lauf(z, "2026-12-14");
  assert.ok(S.serieStatus(z, tag("2026-12-14")).heuteGeuebt);
  assert.strictEqual(S.serieStatus(z, tag("2026-12-15")).tage, 1);
  assert.ok(S.serieStatus(z, tag("2026-12-16")).inGefahr);
  var weg = S.serieStatus(z, tag("2026-12-17"));
  assert.strictEqual(weg.tage, 0); assert.ok(weg.gerissen);
});

test("Abzeichen: erster Test, Volltreffer, Allrounder, Fehler-Killer", function () {
  var z = S.leererZustand();
  var r = S.testAbgeschlossen(z, { fach: "mathe", richtig: 3, gesamt: 3, vollerTest: true, wiederholung: false }, tag("2026-12-14"), alle);
  assert.deepStrictEqual(r.neueAbzeichen.map(function (a) { return a.id; }), ["erster-test", "perfekt"]);
  r = S.testAbgeschlossen(z, { fach: "franzoesisch", richtig: 10, gesamt: 12, vollerTest: false, wiederholung: true }, tag("2026-12-14"), alle);
  assert.deepStrictEqual(r.neueAbzeichen.map(function (a) { return a.id; }), ["alle-faecher", "fehler-10"]);
  r = S.testAbgeschlossen(z, { fach: "mathe", richtig: 3, gesamt: 3, vollerTest: true, wiederholung: true }, tag("2026-12-14"), alle);
  assert.strictEqual(r.neueAbzeichen.length, 0);
});

test("Level-Aufstieg wird erkannt", function () {
  var z = S.leererZustand(); z.xp = 95;
  var r = lauf(z, "2026-12-14");
  assert.ok(r.levelAufstieg); assert.strictEqual(r.levelNachher.name, "Lehrling");
});

console.log("\n" + ok + " Prüfungen bestanden.");
