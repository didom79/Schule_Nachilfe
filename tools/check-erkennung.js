#!/usr/bin/env node
/* Prüft die Checklisten-Erkennung mit Beispiel-Checklisten. Aufruf: node tools/check-erkennung.js */
"use strict";
var assert = require("assert");
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var E = require("../js/erkennung.js");

var ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../content/kapitel.js"), "utf8"), ctx);
var K = ctx.window.KAPITEL;
var ok = 0;
function test(name, fn) { fn(); ok++; console.log("✓ " + name); }
function vorgeschlagen(text, fach) {
  return Array.from(E.abgleichen(text, K[fach].kapitel)).filter(function (e) { return e.vorschlag; }).map(function (e) { return String(e.kapitel.id); });
}

test("Mathe-Checkliste: Terme und binomische Formeln", function () {
  var text = "Checkliste 2. Klassenarbeit Mathematik\nIch kann ...\n- Terme mit mehreren Variablen zusammenfassen\n" +
    "- Summen multiplizieren (Klammern ausmultiplizieren)\n- die binomischen Formeln anwenden\n- ausklammern / faktorisieren";
  assert.deepStrictEqual(vorgeschlagen(text, "mathe"), ["m-3"]);
});

test("Mathe mit Lesefehlern der Texterkennung", function () {
  var text = "lch kann die binomlschen Formeln anwenden\nTerrne zusammenfassen\nGleichungssysterne lösen mit dem Einsetzungsverfahren";
  var v = vorgeschlagen(text, "mathe");
  assert.ok(v.indexOf("m-3") !== -1, v);
  assert.ok(v.indexOf("m-5") !== -1, v);
});

test("Mathe: zwei Kapitel (Funktionen + Gleichungssysteme)", function () {
  var text = "Steigung und y-Achsenabschnitt bestimmen, Nullstellen berechnen, Funktionsgleichung aufstellen. " +
    "Lineare Gleichungssysteme: Gleichsetzungsverfahren, Additionsverfahren";
  var v = vorgeschlagen(text, "mathe");
  assert.deepStrictEqual(v.slice().sort(), ["m-2", "m-5"]);
});

test("Echte Foto-Erkennung: starkes und schwächeres Kapitel", function () {
  // So kam der Text aus Tesseract bei einer fotografierten Probe-Checkliste
  var text = "Checkliste zur 2. Mathearbeit (Klasse 8b)\nIch kann ...\n[ 1 Terme mit mehreren Variablen zusammenfassen\n" +
    "[ 1 Summen multiplizieren und Klammern auflösen\n[ 1 die binomischen Formeln anwenden\n[ 1 Terme faktorisieren (ausklammern)\n" +
    "[ ] lineare Gleichungssysteme mit dem\nEinsetzungsverfahren lösen\n[ 1 das Additionsverfahren anwenden\nBuch S. 74-100, S. 132-150";
  assert.deepStrictEqual(vorgeschlagen(text, "mathe"), ["m-3", "m-5"]);
});

test("Englisch: Unit 2 conditionals", function () {
  var text = "Checklist Class Test Unit 2\n- if-clauses (conditional 1, 2, 3)\n- adverbs of degree\n- vocabulary: food and cooking\n- New Orleans, Hurricane Katrina";
  assert.deepStrictEqual(vorgeschlagen(text, "englisch"), ["e-2"]);
});

test("Deutsch: Konjunktiv und indirekte Rede", function () {
  var text = "Kompetenzcheck Deutsch\nIch kann den Konjunktiv I bilden und die indirekte Rede verwenden.\nIch kenne die würde-Ersatzform.\nIch kann Satzglieder bestimmen.";
  assert.deepStrictEqual(vorgeschlagen(text, "deutsch"), ["d-13"]);
});

test("Deutsch: Kurzgeschichte und Inhaltsangabe", function () {
  var text = "Merkmale einer Kurzgeschichte nennen, eine erweiterte Inhaltsangabe schreiben, Wendepunkt erkennen";
  assert.deepStrictEqual(vorgeschlagen(text, "deutsch"), ["d-7"]);
});

test("Unpassender Text schlägt nichts vor", function () {
  assert.deepStrictEqual(vorgeschlagen("Bitte Sportsachen mitbringen. Elternabend am Dienstag.", "mathe"), []);
});

test("Wortvergleich", function () {
  assert.ok(E.passt("binomische", "binomischen"));
  assert.ok(E.passt("gleichungssystem", "gleichungssysteme"));
  assert.ok(!E.passt("term", "test"));
});

console.log("\n" + ok + " Prüfungen bestanden.");
