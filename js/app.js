/* Yahyas Lernseite – App-Logik (ohne Framework, läuft offline als PWA) */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var STORAGE_KEY = "lern-fortschritt-v1";

  /* ---------- Hilfsfunktionen ---------- */

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function fach(id) {
    return window.FAECHER.find(function (f) { return f.id === id; });
  }

  function testsVon(fachId) {
    return window.TESTS.filter(function (t) { return t.fach === fachId; });
  }

  function findTest(id) {
    return window.TESTS.find(function (t) { return t.id === id; });
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function quelleBadge(quelle, angabe) {
    if (quelle === "buch") {
      return '<span class="badge badge-buch" title="' + esc(angabe || "Aus Buch oder Material") + '">Aus dem Buch' +
        (angabe ? ": " + esc(angabe) : "") + "</span>";
    }
    return '<span class="badge badge-extra" title="Nicht aus dem Buch oder Material – selbst ergänzt">Ergänzt (nicht aus dem Buch)</span>';
  }

  /* ---------- Fortschritt ---------- */

  function ladeFortschritt() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function speichereErgebnis(testId, richtig, gesamt) {
    var data = ladeFortschritt();
    var prozent = Math.round((richtig / gesamt) * 100);
    var alt = data[testId] || { best: 0, versuche: 0 };
    data[testId] = {
      best: Math.max(alt.best, prozent),
      letzte: prozent,
      versuche: (alt.versuche || 0) + 1,
      datum: new Date().toISOString()
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) { /* privat-Modus */ }
  }

  /* ---------- Antworten prüfen ---------- */

  function normalisiere(text, grossKlein, ohneLeerzeichen) {
    var t = String(text || "")
      .replace(/[‘’ʼ`´]/g, "'")
      .replace(/[–—−]/g, "-")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[.!]+$/, "")
      .trim();
    if (ohneLeerzeichen) t = t.replace(/\s/g, "").replace(/,/g, ".");
    return grossKlein ? t : t.toLowerCase();
  }

  function ohneAkzente(text) {
    return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // Ergebnis: { status: "richtig" | "akzent" | "falsch", loesung: "..." }
  function pruefe(frage, eingabe) {
    if (frage.typ === "auswahl" || frage.typ === "wahrfalsch") {
      return { status: eingabe === frage.richtig ? "richtig" : "falsch" };
    }

    if (frage.typ === "zahl") {
      var wert = parseFloat(String(eingabe).replace(/\s/g, "").replace(",", ".").replace("−", "-"));
      var toleranz = frage.toleranz || 0.0001;
      var ok = !isNaN(wert) && Math.abs(wert - frage.richtig) <= toleranz;
      return { status: ok ? "richtig" : "falsch", loesung: String(frage.richtig).replace(".", ",") };
    }

    // typ "eingabe"
    var antworten = frage.antworten || [];
    var gk = !!frage.grossKlein;
    var ol = !!frage.ohneLeerzeichen;
    var e = normalisiere(eingabe, gk, ol);
    for (var i = 0; i < antworten.length; i++) {
      if (normalisiere(antworten[i], gk, ol) === e) return { status: "richtig" };
    }
    // Groß/Klein falsch?
    if (gk) {
      for (var k = 0; k < antworten.length; k++) {
        if (normalisiere(antworten[k], false, ol) === normalisiere(eingabe, false, ol)) {
          return { status: "gross", loesung: antworten[0] };
        }
      }
    }
    // Nur Akzente falsch?
    for (var j = 0; j < antworten.length; j++) {
      if (ohneAkzente(normalisiere(antworten[j], false, ol)) === ohneAkzente(normalisiere(eingabe, false, ol))) {
        return { status: "akzent", loesung: antworten[0] };
      }
    }
    return { status: "falsch", loesung: antworten[0] };
  }

  /* ---------- Seiten ---------- */

  function seiteStart() {
    var fortschritt = ladeFortschritt();
    var html = '<section class="hero"><h1>Hallo Yahya! 👋</h1>' +
      "<p>Such dir ein Fach aus. Jeder Test sagt dir sofort, ob deine Antwort stimmt, und erklärt die Regel dazu.</p></section>" +
      '<section class="grid">';
    window.FAECHER.forEach(function (f) {
      var tests = testsVon(f.id);
      var fertig = tests.filter(function (t) { return fortschritt[t.id]; }).length;
      html += '<a class="card fach-card" style="--fach:' + f.farbe + '" href="#/fach/' + f.id + '">' +
        '<span class="fach-icon" aria-hidden="true">' + f.icon + "</span>" +
        "<strong>" + esc(f.name) + "</strong>" +
        "<small>" + tests.length + (tests.length === 1 ? " Test" : " Tests") +
        (tests.length ? " · " + fertig + " geübt" : "") + "</small></a>";
    });
    html += "</section>";
    return html;
  }

  function seiteFach(fachId) {
    var f = fach(fachId);
    if (!f) return seiteNichtGefunden();
    var fortschritt = ladeFortschritt();
    var tests = testsVon(fachId);
    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › ' + esc(f.name) + "</nav>" +
      '<h1 style="color:' + f.farbe + '">' + f.icon + " " + esc(f.name) + "</h1>";
    if (!tests.length) {
      html += '<p class="leer">Hier gibt es noch keine Tests. Schick ein Foto von Buchseite, Checkliste oder Arbeitsblatt, dann kommt ein Test dazu.</p>';
      return html;
    }
    html += '<ul class="test-liste">';
    tests.forEach(function (t) {
      var p = fortschritt[t.id];
      html += '<li class="card test-card">' +
        "<div><h2>" + esc(t.titel) + "</h2>" +
        "<p>" + esc(t.beschreibung || "") + "</p>" +
        quelleBadge(t.quelle, t.quellenangabe) +
        (p ? ' <span class="badge badge-score">Bestes Ergebnis: ' + p.best + " %</span>" : "") +
        "</div>" +
        '<div class="actions">' +
        '<a class="btn" href="#/test/' + esc(t.id) + '">Test starten</a>' +
        '<a class="btn btn-ghost" href="#/regeln/' + esc(t.id) + '">Regeln</a>' +
        '<a class="btn btn-ghost" href="#/spick/' + esc(t.id) + '">Spickzettel</a>' +
        "</div></li>";
    });
    html += "</ul>";
    return html;
  }

  function regelnHtml(t) {
    if (!t.regeln || !t.regeln.length) return "<p>Für diesen Test gibt es keine Regel-Erklärung.</p>";
    return t.regeln.map(function (r, i) {
      return '<article class="regel" id="regel-' + i + '"><h3>' + esc(r.titel) + "</h3>" +
        "<p>" + r.text + "</p>" +
        (r.beispiele && r.beispiele.length
          ? '<ul class="beispiele">' + r.beispiele.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>"
          : "") +
        "</article>";
    }).join("");
  }

  function seiteRegeln(testId) {
    var t = findTest(testId);
    if (!t) return seiteNichtGefunden();
    var f = fach(t.fach);
    return '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '">' + esc(f.name) + "</a> › Regeln</nav>" +
      "<h1>Kurz erklärt: " + esc(t.titel) + "</h1>" + quelleBadge(t.quelle, t.quellenangabe) +
      regelnHtml(t) +
      '<div class="actions"><a class="btn" href="#/test/' + esc(t.id) + '">Jetzt üben</a>' +
      '<a class="btn btn-ghost" href="#/spick/' + esc(t.id) + '">Spickzettel</a></div>';
  }

  function seiteSpick(testId) {
    var t = findTest(testId);
    if (!t) return seiteNichtGefunden();
    var f = fach(t.fach);
    var html = '<nav class="crumbs no-print"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '">' + esc(f.name) + "</a> › Spickzettel</nav>" +
      '<div class="spick"><h1>Spickzettel: ' + esc(t.titel) + "</h1>" +
      '<p class="spick-meta">' + esc(f.name) + " · " + quelleBadge(t.quelle, t.quellenangabe) + "</p>";
    (t.spickzettel || []).forEach(function (block) {
      html += '<section class="spick-block"><h2>' + esc(block.titel) + "</h2><ul>" +
        block.punkte.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul></section>";
    });
    html += "</div>" +
      '<div class="actions no-print"><button class="btn" onclick="window.print()">Drucken</button>' +
      '<a class="btn btn-ghost" href="#/test/' + esc(t.id) + '">Test starten</a></div>';
    return html;
  }

  function seiteNichtGefunden() {
    return '<h1>Seite nicht gefunden</h1><p><a href="#/">Zurück zu den Fächern</a></p>';
  }

  /* ---------- Quiz ---------- */

  var quiz = null;

  function starteQuiz(testId, nurIndizes) {
    var t = findTest(testId);
    if (!t) { app.innerHTML = seiteNichtGefunden(); return; }
    var indizes = nurIndizes || t.fragen.map(function (_, i) { return i; });
    quiz = {
      test: t,
      reihenfolge: indizes,
      pos: 0,
      richtig: 0,
      falsch: [],
      beantwortet: false,
      optionen: null
    };
    zeigeFrage();
  }

  function zeigeFrage() {
    var t = quiz.test;
    var f = fach(t.fach);
    var idx = quiz.reihenfolge[quiz.pos];
    var q = t.fragen[idx];
    quiz.beantwortet = false;

    var fortschritt = Math.round((quiz.pos / quiz.reihenfolge.length) * 100);
    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '">' + esc(f.name) + "</a> › " + esc(t.titel) + "</nav>" +
      '<div class="progress" role="progressbar" aria-valuenow="' + fortschritt + '" aria-valuemin="0" aria-valuemax="100">' +
      '<div style="width:' + fortschritt + '%;background:' + f.farbe + '"></div></div>' +
      '<p class="zaehler">Frage ' + (quiz.pos + 1) + " von " + quiz.reihenfolge.length +
      (q.quelle && q.quelle !== t.quelle ? " · " + quelleBadge(q.quelle, q.quellenangabe) : "") + "</p>" +
      '<form class="card frage" id="frage-form" autocomplete="off">' +
      '<h2 class="frage-text">' + q.frage + "</h2>";

    if (q.typ === "auswahl") {
      quiz.optionen = shuffle(q.optionen.map(function (text, i) { return { text: text, i: i }; }));
      html += '<div class="optionen">' + quiz.optionen.map(function (o) {
        return '<label class="option"><input type="radio" name="antwort" value="' + o.i + '"> <span>' + o.text + "</span></label>";
      }).join("") + "</div>";
    } else if (q.typ === "wahrfalsch") {
      html += '<div class="optionen optionen-zwei">' +
        '<label class="option"><input type="radio" name="antwort" value="true"> <span>✔ Richtig</span></label>' +
        '<label class="option"><input type="radio" name="antwort" value="false"> <span>✘ Falsch</span></label></div>';
    } else {
      var inputmode = q.typ === "zahl" ? ' inputmode="decimal"' : "";
      var lang = q.sprache ? ' lang="' + esc(q.sprache) + '"' : "";
      html += '<input class="eingabe" id="eingabe" name="antwort" type="text" autocapitalize="off" spellcheck="false"' + inputmode + lang +
        ' placeholder="Deine Antwort" aria-label="Deine Antwort">';
      if (q.sprache === "fr") {
        html += '<div class="akzente" aria-label="Sonderzeichen">' +
          ["é", "è", "ê", "à", "â", "ç", "î", "ô", "û", "ù", "ë", "ï", "œ"].map(function (c) {
            return '<button type="button" class="akzent-btn" data-char="' + c + '">' + c + "</button>";
          }).join("") + "</div>";
      }
    }

    html += (q.tipp ? '<details class="tipp"><summary>Tipp anzeigen</summary><p>' + q.tipp + "</p></details>" : "") +
      '<div id="feedback" class="feedback" aria-live="polite"></div>' +
      '<div class="actions"><button class="btn" type="submit" id="pruefen-btn">Prüfen</button></div>' +
      "</form>";

    app.innerHTML = html;

    var form = document.getElementById("frage-form");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (quiz.beantwortet) { weiter(); } else { auswerten(); }
    });

    var eingabe = document.getElementById("eingabe");
    if (eingabe) {
      eingabe.focus();
      Array.prototype.forEach.call(document.querySelectorAll(".akzent-btn"), function (btn) {
        btn.addEventListener("click", function () {
          var s = eingabe.selectionStart, e = eingabe.selectionEnd;
          eingabe.value = eingabe.value.slice(0, s) + btn.dataset.char + eingabe.value.slice(e);
          eingabe.focus();
          eingabe.setSelectionRange(s + 1, s + 1);
        });
      });
    }
  }

  function auswerten() {
    var t = quiz.test;
    var idx = quiz.reihenfolge[quiz.pos];
    var q = t.fragen[idx];
    var form = document.getElementById("frage-form");
    var fb = document.getElementById("feedback");
    var wert;

    if (q.typ === "auswahl" || q.typ === "wahrfalsch") {
      var gewaehlt = form.querySelector('input[name="antwort"]:checked');
      if (!gewaehlt) { fb.innerHTML = '<p class="hinweis">Wähle zuerst eine Antwort aus.</p>'; return; }
      wert = q.typ === "auswahl" ? parseInt(gewaehlt.value, 10) : gewaehlt.value === "true";
    } else {
      wert = document.getElementById("eingabe").value;
      if (!wert.trim()) { fb.innerHTML = '<p class="hinweis">Schreib zuerst eine Antwort.</p>'; return; }
    }

    var ergebnis = pruefe(q, wert);
    quiz.beantwortet = true;

    var loesungText = "";
    if (q.typ === "auswahl") loesungText = q.optionen[q.richtig];
    else if (q.typ === "wahrfalsch") loesungText = q.richtig ? "Richtig" : "Falsch";
    else loesungText = esc(ergebnis.loesung);

    var kopf;
    if (ergebnis.status === "richtig") {
      quiz.richtig++;
      kopf = '<p class="ok">✅ Richtig!</p>';
    } else if (ergebnis.status === "akzent") {
      quiz.falsch.push(idx);
      kopf = '<p class="fast">🟡 Fast! Achte auf Akzente und Sonderzeichen (é, è, ç, ä, ö …). Richtig geschrieben: <strong>' + loesungText + "</strong></p>";
    } else if (ergebnis.status === "gross") {
      quiz.falsch.push(idx);
      kopf = '<p class="fast">🟡 Fast! Achte auf Groß- und Kleinschreibung. Richtig: <strong>' + loesungText + "</strong></p>";
    } else {
      quiz.falsch.push(idx);
      kopf = '<p class="nok">❌ Leider falsch. Richtig ist: <strong>' + loesungText + "</strong></p>";
    }

    var regelLink = (typeof q.regel === "number" && t.regeln && t.regeln[q.regel])
      ? '<details class="regel-mini"><summary>Regel: ' + esc(t.regeln[q.regel].titel) + "</summary><p>" + t.regeln[q.regel].text + "</p></details>"
      : "";

    fb.className = "feedback feedback-" + ergebnis.status;
    fb.innerHTML = kopf + (q.erklaerung ? '<p class="erklaerung">' + q.erklaerung + "</p>" : "") + regelLink;

    // Auswahl sperren und markieren
    Array.prototype.forEach.call(form.querySelectorAll("input"), function (inp) { inp.disabled = true; });
    Array.prototype.forEach.call(form.querySelectorAll(".akzent-btn"), function (b) { b.disabled = true; });
    if (q.typ === "auswahl" || q.typ === "wahrfalsch") {
      Array.prototype.forEach.call(form.querySelectorAll(".option"), function (label) {
        var v = label.querySelector("input").value;
        var istRichtig = q.typ === "auswahl" ? parseInt(v, 10) === q.richtig : (v === "true") === q.richtig;
        if (istRichtig) label.classList.add("option-richtig");
        else if (label.querySelector("input").checked) label.classList.add("option-falsch");
      });
    }

    var btn = document.getElementById("pruefen-btn");
    btn.textContent = quiz.pos + 1 < quiz.reihenfolge.length ? "Weiter →" : "Ergebnis ansehen";
    btn.focus();
  }

  function weiter() {
    quiz.pos++;
    if (quiz.pos < quiz.reihenfolge.length) { zeigeFrage(); window.scrollTo(0, 0); }
    else zeigeErgebnis();
  }

  function zeigeErgebnis() {
    var t = quiz.test;
    var f = fach(t.fach);
    var gesamt = quiz.reihenfolge.length;
    var prozent = Math.round((quiz.richtig / gesamt) * 100);
    var vollerTest = gesamt === t.fragen.length;
    if (vollerTest) speichereErgebnis(t.id, quiz.richtig, gesamt);

    var lob = prozent === 100 ? "Perfekt! 🏆" :
      prozent >= 80 ? "Sehr gut! 💪" :
      prozent >= 60 ? "Gut gemacht! Übe die Fehler noch einmal." :
      "Nicht schlimm. Lies die Regeln und versuch es nochmal. 🙂";

    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '">' + esc(f.name) + "</a> › Ergebnis</nav>" +
      '<section class="card ergebnis"><h1>' + quiz.richtig + " von " + gesamt + " richtig (" + prozent + " %)</h1>" +
      "<p>" + lob + "</p>" +
      (vollerTest ? "" : '<p class="hinweis">Das war eine Fehler-Runde. Sie zählt nicht als Bestergebnis.</p>');

    if (quiz.falsch.length) {
      html += "<h2>Das solltest du nochmal anschauen</h2><ul class=\"fehler-liste\">" +
        quiz.falsch.map(function (i) {
          var q = t.fragen[i];
          var loes = q.typ === "auswahl" ? q.optionen[q.richtig] :
            q.typ === "wahrfalsch" ? (q.richtig ? "Richtig" : "Falsch") :
            q.typ === "zahl" ? String(q.richtig).replace(".", ",") : esc(q.antworten[0]);
          return "<li><span>" + q.frage + "</span><br><strong>Lösung:</strong> " + loes + "</li>";
        }).join("") + "</ul>";
    }

    html += '<div class="actions">' +
      (quiz.falsch.length ? '<button class="btn" id="fehler-btn">Nur Fehler wiederholen</button>' : "") +
      '<button class="btn btn-ghost" id="nochmal-btn">Ganzen Test nochmal</button>' +
      '<a class="btn btn-ghost" href="#/spick/' + esc(t.id) + '">Spickzettel</a>' +
      '<a class="btn btn-ghost" href="#/fach/' + f.id + '">Zurück zum Fach</a></div></section>';

    app.innerHTML = html;
    var falsch = quiz.falsch.slice();
    var fehlerBtn = document.getElementById("fehler-btn");
    if (fehlerBtn) fehlerBtn.addEventListener("click", function () { starteQuiz(t.id, falsch); });
    document.getElementById("nochmal-btn").addEventListener("click", function () { starteQuiz(t.id); });
    window.scrollTo(0, 0);
  }

  /* ---------- Router ---------- */

  function route() {
    var hash = location.hash.replace(/^#\/?/, "");
    var teile = hash.split("/").map(decodeURIComponent);
    quiz = null;

    if (!hash) app.innerHTML = seiteStart();
    else if (teile[0] === "fach") app.innerHTML = seiteFach(teile[1]);
    else if (teile[0] === "regeln") app.innerHTML = seiteRegeln(teile[1]);
    else if (teile[0] === "spick") app.innerHTML = seiteSpick(teile[1]);
    else if (teile[0] === "test") starteQuiz(teile[1]);
    else app.innerHTML = seiteNichtGefunden();

    if (!document.getElementById("eingabe")) app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();

  /* ---------- Als App installieren (PWA) ---------- */

  var installPrompt = null;
  var installBtn = document.getElementById("install-btn");
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installPrompt = e;
    installBtn.hidden = false;
  });
  installBtn.addEventListener("click", function () {
    if (!installPrompt) return;
    installPrompt.prompt();
    installPrompt.userChoice.finally(function () { installPrompt = null; installBtn.hidden = true; });
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (err) { console.warn("Service Worker:", err); });
    });
  }

  // Für Tests im Browser
  window.__lernApp = { pruefe: pruefe, normalisiere: normalisiere };
})();
