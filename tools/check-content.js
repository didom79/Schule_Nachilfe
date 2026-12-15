#!/usr/bin/env node
/* Prüft alle Tests in content/ auf Fehler. Aufruf: node tools/check-content.js */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var ctx = { console: console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/registry.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/vokabeln.js"), "utf8"), ctx);

var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
var sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
var fehler = [];

fs.readdirSync(path.join(root, "content")).filter(function (f) { return f.endsWith(".js"); }).forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, "content", f), "utf8"), ctx, { filename: "content/" + f });
  if (html.indexOf('src="content/' + f + '"') === -1) fehler.push("content/" + f + " fehlt in index.html");
  if (sw.indexOf('"content/' + f + '"') === -1) fehler.push("content/" + f + " fehlt in sw.js (DATEIEN)");
});

var faecher = ctx.FAECHER.map(function (f) { return f.id; });
var ids = {};
ctx.TESTS.forEach(function (t) {
  var wo = "Test " + t.id;
  if (ids[t.id]) fehler.push(wo + ": ID doppelt");
  ids[t.id] = true;
  if (faecher.indexOf(t.fach) === -1) fehler.push(wo + ": unbekanntes Fach " + t.fach);
  if (["buch", "ergaenzt", "lehrer"].indexOf(t.quelle) === -1) fehler.push(wo + ': quelle muss "buch", "lehrer" oder "ergaenzt" sein');
  if (t.quelle === "buch" && !t.quellenangabe) fehler.push(wo + ": quelle buch ohne quellenangabe");
  if (!t.titel) fehler.push(wo + ": titel fehlt");
  if (!t.fragen || !t.fragen.length) fehler.push(wo + ": keine Fragen");
  (t.fragen || []).forEach(function (q, i) {
    var w = wo + ", Frage " + (i + 1);
    if (!q.frage) fehler.push(w + ": Fragetext fehlt");
    if (!q.erklaerung) fehler.push(w + ": erklaerung fehlt");
    if (typeof q.regel === "number" && !(t.regeln && t.regeln[q.regel])) fehler.push(w + ": regel " + q.regel + " gibt es nicht");
    switch (q.typ) {
      case "auswahl":
        if (!Array.isArray(q.optionen) || q.optionen.length < 2) fehler.push(w + ": mind. 2 optionen nötig");
        else if (typeof q.richtig !== "number" || !q.optionen[q.richtig]) fehler.push(w + ": richtig zeigt auf keine Option");
        break;
      case "wahrfalsch":
        if (typeof q.richtig !== "boolean") fehler.push(w + ": richtig muss true oder false sein");
        break;
      case "zahl":
        if (typeof q.richtig !== "number") fehler.push(w + ": richtig muss eine Zahl sein");
        break;
      case "eingabe":
        if (!Array.isArray(q.antworten) || !q.antworten.length) fehler.push(w + ": antworten fehlen");
        break;
      default:
        fehler.push(w + ": unbekannter typ " + q.typ);
    }
  });
  (t.spickzettel || []).forEach(function (b, i) {
    if (!b.titel || !Array.isArray(b.punkte)) fehler.push(wo + ", Spickzettel-Block " + (i + 1) + ": titel/punkte fehlen");
  });
});

// Kapitel, Art und Baupläne
var kapitelIds = {};
Object.keys(ctx.KAPITEL || {}).forEach(function (fid) {
  if (faecher.indexOf(fid) === -1) fehler.push("KAPITEL: unbekanntes Fach " + fid);
  var b = ctx.KAPITEL[fid];
  (b.kapitel || []).forEach(function (k) {
    if (kapitelIds[k.id]) fehler.push("Kapitel " + k.id + ": ID doppelt");
    kapitelIds[k.id] = fid;
    if (!k.titel) fehler.push("Kapitel " + k.id + ": titel fehlt");
  });
  if (b.aktuell && kapitelIds[b.aktuell] !== fid) fehler.push("KAPITEL." + fid + ".aktuell zeigt auf kein Kapitel des Fachs");
});
ctx.TESTS.forEach(function (t) {
  if (t.kapitel && kapitelIds[t.kapitel] !== t.fach) fehler.push("Test " + t.id + ": kapitel " + t.kapitel + " gibt es in " + t.fach + " nicht");
  if (t.art && ["uebung", "klassenarbeit"].indexOf(t.art) === -1) fehler.push("Test " + t.id + ': art muss "uebung" oder "klassenarbeit" sein');
});
(ctx.BAUPLAENE || []).forEach(function (bp) {
  var wo = "Bauplan " + bp.id;
  if (ids[bp.id]) fehler.push(wo + ": ID doppelt");
  ids[bp.id] = true;
  if (bp.kapitel && kapitelIds[bp.kapitel] !== bp.fach) fehler.push(wo + ": kapitel passt nicht zum Fach");
  if (["buch", "ergaenzt", "lehrer"].indexOf(bp.quelle) === -1) fehler.push(wo + ": quelle fehlt");
  if (bp.uebung && !ctx.TESTS.some(function (t) { return t.id === bp.uebung; })) fehler.push(wo + ": uebung " + bp.uebung + " gibt es nicht");
  if (!bp.schritte || !bp.schritte.length || !bp.checkliste || !bp.checkliste.length) fehler.push(wo + ": schritte/checkliste fehlen");
});

(ctx.LEHRERPLAENE || []).forEach(function (lp) {
  var wo = "Lehrer-Plan " + lp.id;
  if (faecher.indexOf(lp.fach) === -1) fehler.push(wo + ": unbekanntes Fach");
  (lp.teile || []).forEach(function (teil) {
    (teil.ids || []).forEach(function (id) {
      if (!ids[id]) fehler.push(wo + ", " + teil.titel + ": " + id + " gibt es nicht");
    });
  });
});

if (fehler.length) {
  console.error(fehler.length + " Problem(e):\n- " + fehler.join("\n- "));
  process.exit(1);
}
console.log("OK: " + ctx.TESTS.length + " Tests mit " +
  ctx.TESTS.reduce(function (s, t) { return s + t.fragen.length; }, 0) + " Fragen in " + faecher.length + " Fächern.");
