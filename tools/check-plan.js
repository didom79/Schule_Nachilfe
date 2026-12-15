#!/usr/bin/env node
/* Prüft die Planungs-Regeln (Countdown, Tagesvorschlag, Weitermachen). Aufruf: node tools/check-plan.js */
"use strict";
var assert = require("assert");
var Plan = require("../js/plan.js");
var ok = 0;
function test(name, fn) { fn(); ok++; console.log("✓ " + name); }

var heute = new Date(2026, 11, 15, 10, 0);

test("tageBis und Countdown", function () {
  assert.strictEqual(Plan.tageBis("2026-12-21", heute), 6);
  assert.strictEqual(Plan.tageBis("2026-12-15", heute), 0);
  assert.strictEqual(Plan.tageBis("2027-01-05", heute), 21);
  assert.strictEqual(Plan.countdownText(6), "in 6 Tagen");
  assert.strictEqual(Plan.countdownText(1), "morgen");
  assert.strictEqual(Plan.countdownText(0), "heute");
  assert.strictEqual(Plan.countdownText(-2), "vorbei");
});

test("kommende Arbeiten sortiert, vergangene weg", function () {
  var plan = { arbeiten: [
    { id: "b", datum: "2026-12-20" }, { id: "alt", datum: "2026-12-01" }, { id: "a", datum: "2026-12-16" }
  ] };
  assert.deepStrictEqual(Plan.kommendeArbeiten(plan, heute).map(function (a) { return a.id; }), ["a", "b"]);
});

var tests = [
  { id: "t1", kapitel: "m-3" }, { id: "t2", kapitel: "m-3" }, { id: "t3", kapitel: "m-5" }, { id: "t4", kapitel: "m-2" }
];

test("Tagesvorschlag: noch nie gemacht zuerst", function () {
  var fortschritt = { t1: { best: 50, datum: "2026-12-10T10:00:00" } };
  var v = Plan.tagesVorschlag({ kapitel: ["m-3", "m-5"] }, tests, fortschritt, heute);
  assert.strictEqual(v.test.id, "t2");
  assert.strictEqual(v.erledigt, false);
});

test("Tagesvorschlag: schwächstes Ergebnis, heute geübte zuletzt", function () {
  var fortschritt = {
    t1: { best: 40, datum: "2026-12-15T08:00:00" },
    t2: { best: 70, datum: "2026-12-12T08:00:00" },
    t3: { best: 90, datum: "2026-12-11T08:00:00" }
  };
  var v = Plan.tagesVorschlag({ kapitel: ["m-3", "m-5"] }, tests, fortschritt, heute);
  assert.strictEqual(v.test.id, "t2");
});

test("Tagesvorschlag: alles heute geübt -> erledigt", function () {
  var fortschritt = { t3: { best: 90, datum: "2026-12-15T08:00:00" } };
  var v = Plan.tagesVorschlag({ kapitel: ["m-5"] }, tests, fortschritt, heute);
  assert.strictEqual(v.test.id, "t3");
  assert.strictEqual(v.erledigt, true);
  assert.strictEqual(Plan.tagesVorschlag({ kapitel: ["m-6"] }, tests, {}, heute), null);
});

test("Bereitschaft zählt Tests ab 80 %", function () {
  var b = Plan.bereitschaft({ kapitel: ["m-3", "m-5"] }, tests, { t1: { best: 80 }, t2: { best: 60 } });
  assert.deepStrictEqual(b, { gut: 1, gesamt: 3, prozent: 33 });
});

test("Weitermachen: nur bis 7 Tage, nicht für Startseite", function () {
  var jetzt = heute.getTime();
  assert.strictEqual(Plan.sprungZiel({ hash: "#/test/x", zeit: jetzt - 2 * 86400000 }, jetzt), "#/test/x");
  assert.strictEqual(Plan.sprungZiel({ hash: "#/test/x", zeit: jetzt - 8 * 86400000 }, jetzt), null);
  assert.strictEqual(Plan.sprungZiel({ hash: "#/", zeit: jetzt }, jetzt), null);
  assert.strictEqual(Plan.sprungZiel(null, jetzt), null);
});

test("Weitermachen: Ort und Quiz-Stand merken", function () {
  var daten = {};
  global.localStorage = { getItem: function (k) { return k in daten ? daten[k] : null; }, setItem: function (k, v) { daten[k] = String(v); } };
  delete require.cache[require.resolve("../js/plan.js")];
  var P = require("../js/plan.js");
  P.merkeOrt("#/test/a", 1);
  P.setzeQuizStand("#/test/a", { pos: 3 }, 2);
  P.merkeOrt("#/regeln/a", 3);
  P.merkeOrt("#/", 4);
  var ort = P.ladeOrt();
  assert.strictEqual(ort.hash, "#/regeln/a");
  assert.strictEqual(P.ladeQuizStand("#/test/a").pos, 3);
  P.setzeQuizStand("#/test/a", null);
  assert.strictEqual(P.ladeQuizStand("#/test/a"), null);
  for (var i = 0; i < 8; i++) P.setzeQuizStand("#/test/t" + i, { pos: i }, 10 + i);
  assert.strictEqual(P.ladeQuizStand("#/test/t0"), null);
  assert.strictEqual(P.ladeQuizStand("#/test/t7").pos, 7);
  delete global.localStorage;
});

console.log("\nAlle " + ok + " Prüfungen bestanden.");
