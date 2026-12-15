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

  var GRUESSE = ["Salut", "Hello", "Hallo", "¡Hola", "Hey"];

  function faecherMitTests() {
    return window.FAECHER.filter(function (f) { return testsVon(f.id).length; }).map(function (f) { return f.id; });
  }

  function levelBalken(lv) {
    return '<div class="xp-balken" role="progressbar" aria-label="Fortschritt zum nächsten Level" aria-valuenow="' + lv.prozent +
      '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + lv.prozent + '%"></div></div>' +
      '<p class="xp-text">' + lv.xp + " XP" +
      (lv.bis ? " · noch " + (lv.bis - lv.xp) + " XP bis <b>" + esc(lv.naechsterName) + "</b>" : " · höchstes Level erreicht!") + "</p>";
  }

  function serieText(st) {
    if (st.heuteGeuebt) return "Heute schon geübt. Stark! ✅";
    if (st.inGefahr) return "Gestern ausgelassen: Übe heute, dann rettet dich dein Wochen-Joker. 🃏";
    if (st.gerissen) return "Deine Serie ist gerissen. Starte heute eine neue! 💪";
    if (st.tage > 0) return "Übe heute einen Test, damit deine Serie weiterläuft.";
    return "Mach heute einen Test und starte deine Lern-Serie.";
  }

  function seiteStart() {
    var fortschritt = ladeFortschritt();
    var einst = window.Spiel.ladeEinstellungen();
    var z = window.Spiel.laden();
    var lv = window.Spiel.levelInfo(z.xp);
    var st = window.Spiel.serieStatus(z, new Date());
    var anzahlAbz = Object.keys(z.abzeichen).length;
    var gruss = GRUESSE[new Date().getDate() % GRUESSE.length];

    var html = '<section class="hero">' +
      "<h1>" + esc(gruss) + " " + esc(einst.name || "") + "! 👋</h1>" +
      "<p>Such dir ein Fach aus. Jede richtige Antwort bringt Punkte.</p></section>" +
      '<section class="stats">' +
      '<a class="card stat stat-level" href="#/erfolge"><span class="stat-label">Level ' + lv.nr + "</span>" +
      '<strong class="stat-wert">' + esc(lv.name) + "</strong>" + levelBalken(lv) + "</a>" +
      '<a class="card stat stat-serie' + (st.heuteGeuebt ? " aktiv" : "") + '" href="#/erfolge"><span class="stat-label">Lern-Serie</span>' +
      '<strong class="stat-wert"><span class="flamme" aria-hidden="true">🔥</span> ' + st.tage + (st.tage === 1 ? " Tag" : " Tage") + "</strong>" +
      "<p>" + serieText(st) + "</p></a>" +
      '<a class="card stat" href="#/erfolge"><span class="stat-label">Abzeichen</span>' +
      '<strong class="stat-wert">🏅 ' + anzahlAbz + " / " + window.Spiel.ABZEICHEN.length + "</strong>" +
      "<p>Alle ansehen →</p></a>" +
      "</section>" +
      '<h2 class="abschnitt">Fächer</h2><section class="grid">';
    window.FAECHER.forEach(function (f) {
      var tests = testsVon(f.id);
      var fertig = tests.filter(function (t) { return fortschritt[t.id]; }).length;
      html += '<a class="card fach-card" style="--fach:' + f.farbe + '" href="#/fach/' + f.id + '">' +
        '<span class="fach-icon" aria-hidden="true">' + f.icon + "</span>" +
        "<strong>" + esc(f.name) + "</strong>" +
        "<small>" + tests.length + (tests.length === 1 ? " Test" : " Tests") +
        (tests.length ? " · " + fertig + " geübt" : "") + "</small>" +
        (tests.length ? '<span class="mini-balken"><span style="width:' + Math.round(fertig / tests.length * 100) + '%"></span></span>' : "") +
        "</a>";
    });
    html += "</section>";
    return html;
  }

  function seiteErfolge() {
    var z = window.Spiel.laden();
    var lv = window.Spiel.levelInfo(z.xp);
    var st = window.Spiel.serieStatus(z, new Date());
    var jokerDieseWoche = z.serie.joker.indexOf(window.Spiel.wocheVon(window.Spiel.tagKey(new Date()))) === -1;

    var html = '<nav class="crumbs"><a href="#/">Start</a> › Erfolge</nav><h1>Deine Erfolge</h1>' +
      '<section class="card erfolg-level"><span class="stat-label">Level ' + lv.nr + "</span>" +
      '<strong class="stat-wert">' + esc(lv.name) + "</strong>" + levelBalken(lv) +
      '<ol class="level-leiter">' + window.Spiel.LEVEL.map(function (l, i) {
        return '<li class="' + (i + 1 < lv.nr ? "erreicht" : i + 1 === lv.nr ? "aktuell" : "") + '"><span>' + (i + 1) + "</span> " +
          esc(l.name) + " <small>ab " + l.ab + " XP</small></li>";
      }).join("") + "</ol></section>" +
      '<section class="card"><h2>🔥 Lern-Serie</h2>' +
      "<p><b>" + st.tage + "</b> " + (st.tage === 1 ? "Tag" : "Tage") + " am Stück · Rekord: <b>" + (st.beste || 0) + "</b></p>" +
      "<p>" + serieText(st) + "</p>" +
      '<p class="hinweis">Jeden Tag mindestens einen Test machen. Einmal pro Woche darfst du einen Tag auslassen, dann springt der Joker ein. ' +
      (jokerDieseWoche ? "Joker diese Woche: 🃏 noch frei." : "Joker diese Woche: schon benutzt.") + "</p></section>" +
      '<h2 class="abschnitt">Abzeichen</h2><section class="abzeichen-grid">' +
      window.Spiel.ABZEICHEN.map(function (a) {
        var hat = z.abzeichen[a.id];
        return '<div class="card abzeichen' + (hat ? " erhalten" : "") + '">' +
          '<span class="abz-icon" aria-hidden="true">' + (hat ? a.icon : "🔒") + "</span>" +
          "<strong>" + esc(a.name) + "</strong><small>" + esc(a.text) + "</small>" +
          (hat ? '<small class="abz-datum">erhalten am ' + datumDe(hat) + "</small>" : "") + "</div>";
      }).join("") + "</section>" +
      '<section class="card"><h2>So gibt es Punkte</h2><ul>' +
      "<li>" + window.Spiel.XP_PRO_RICHTIG + " XP für jede richtige Antwort</li>" +
      "<li>+" + window.Spiel.XP_BONUS_PERFEKT + " XP Bonus, wenn ein ganzer Test 100 % hat</li>" +
      "<li>Einen Test wiederholen oder nur die Fehler üben bringt die Hälfte</li></ul></section>";
    return html;
  }

  function datumDe(key) {
    var p = key.split("-");
    return p[2] + "." + p[1] + "." + p[0];
  }

  function seiteEinstellungen() {
    var e = window.Spiel.ladeEinstellungen();
    var html = '<nav class="crumbs"><a href="#/">Start</a> › Einstellungen</nav><h1>Einstellungen</h1>' +
      '<form class="card einst" id="einst-form">' +
      '<label class="feld"><span>Dein Name</span><input class="eingabe" name="name" maxlength="30" value="' + esc(e.name) + '"></label>' +
      '<fieldset class="feld"><legend>Deine Farbe</legend><div class="farben">' +
      window.Spiel.FARBEN.map(function (f) {
        return '<label class="farbe" title="' + esc(f.name) + '"><input type="radio" name="farbe" value="' + f.id + '"' +
          (e.farbe === f.id ? " checked" : "") + '><span style="background:' + f.wert + '"></span><small>' + esc(f.name) + "</small></label>";
      }).join("") + "</div></fieldset>" +
      '<fieldset class="feld"><legend>Aussehen</legend><div class="segment">' +
      [["auto", "Wie das Gerät"], ["hell", "☀️ Hell"], ["dunkel", "🌙 Dunkel"]].map(function (t) {
        return '<label><input type="radio" name="thema" value="' + t[0] + '"' + (e.thema === t[0] ? " checked" : "") + "><span>" + t[1] + "</span></label>";
      }).join("") + "</div></fieldset>" +
      '<label class="schalter"><input type="checkbox" name="toene"' + (e.toene ? " checked" : "") + '><span class="schalter-knopf" aria-hidden="true"></span> Töne bei richtig und falsch</label>' +
      '<p class="hinweis" id="einst-status" aria-live="polite">Änderungen werden sofort gespeichert.</p>' +
      "</form>";
    return html;
  }

  function verbindeEinstellungen() {
    var form = document.getElementById("einst-form");
    if (!form) return;
    function speichern() {
      var e = window.Spiel.ladeEinstellungen();
      e.name = form.elements.name.value.trim().slice(0, 30);
      e.farbe = form.querySelector('input[name="farbe"]:checked').value;
      e.thema = form.querySelector('input[name="thema"]:checked').value;
      e.toene = form.elements.toene.checked;
      window.Spiel.speichereEinstellungen(e);
      wendeEinstellungenAn();
      document.getElementById("einst-status").textContent = "Gespeichert ✓";
    }
    form.addEventListener("input", speichern);
    form.addEventListener("change", function (ev) {
      speichern();
      if (ev.target.name === "toene" && ev.target.checked) window.Effekte.ton("richtig");
    });
    form.addEventListener("submit", function (ev) { ev.preventDefault(); });
  }

  function wendeEinstellungenAn() {
    var e = window.Spiel.ladeEinstellungen();
    var html = document.documentElement;
    if (e.thema === "hell") html.setAttribute("data-theme", "light");
    else if (e.thema === "dunkel") html.setAttribute("data-theme", "dark");
    else html.removeAttribute("data-theme");
    html.style.setProperty("--primary", window.Spiel.farbeWert(e.farbe));
    var dunkel = e.thema === "dunkel" || (e.thema === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dunkel ? "#11151f" : "#ffffff");
    aktualisiereTopbar();
  }

  function aktualisiereTopbar() {
    var box = document.getElementById("topbar-stats");
    if (!box) return;
    var z = window.Spiel.laden();
    var lv = window.Spiel.levelInfo(z.xp);
    var st = window.Spiel.serieStatus(z, new Date());
    box.innerHTML = '<a class="chip' + (st.heuteGeuebt ? " chip-an" : "") + '" href="#/erfolge" title="Lern-Serie">🔥 ' + st.tage + "</a>" +
      '<a class="chip" href="#/erfolge" title="Level ' + lv.nr + ": " + esc(lv.name) + '">⭐ ' + lv.xp + "</a>" +
      '<a class="chip chip-icon" href="#/einstellungen" aria-label="Einstellungen">⚙️</a>';
  }

  function seiteFach(fachId) {
    var f = fach(fachId);
    if (!f) return seiteNichtGefunden();
    var fortschritt = ladeFortschritt();
    var tests = testsVon(fachId);
    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › ' + esc(f.name) + "</nav>" +
      '<h1 class="fach-titel" style="--fach:' + f.farbe + '">' + f.icon + " " + esc(f.name) + "</h1>";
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
      fehlerRunde: !!nurIndizes,
      wiederholung: !!nurIndizes || !!ladeFortschritt()[testId],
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
      kopf = '<p class="ok">✅ Richtig! <span class="xp-plus">+' + (quiz.wiederholung ? window.Spiel.XP_PRO_RICHTIG / 2 : window.Spiel.XP_PRO_RICHTIG) + " XP</span></p>";
      window.Effekte.ton("richtig");
    } else if (ergebnis.status === "akzent") {
      quiz.falsch.push(idx);
      window.Effekte.ton("falsch");
      kopf = '<p class="fast">🟡 Fast! Achte auf Akzente und Sonderzeichen (é, è, ç, ä, ö …). Richtig geschrieben: <strong>' + loesungText + "</strong></p>";
    } else if (ergebnis.status === "gross") {
      quiz.falsch.push(idx);
      window.Effekte.ton("falsch");
      kopf = '<p class="fast">🟡 Fast! Achte auf Groß- und Kleinschreibung. Richtig: <strong>' + loesungText + "</strong></p>";
    } else {
      quiz.falsch.push(idx);
      window.Effekte.ton("falsch");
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
    var vollerTest = !quiz.fehlerRunde;
    var schonGemacht = quiz.wiederholung;
    if (vollerTest) speichereErgebnis(t.id, quiz.richtig, gesamt);

    var z = window.Spiel.laden();
    var belohnung = window.Spiel.testAbgeschlossen(z, {
      fach: t.fach, richtig: quiz.richtig, gesamt: gesamt,
      vollerTest: vollerTest, wiederholung: schonGemacht
    }, new Date(), faecherMitTests());
    window.Spiel.speichern(z);
    aktualisiereTopbar();

    var lob = prozent === 100 ? "Perfekt! 🏆" :
      prozent >= 80 ? "Sehr gut! 💪" :
      prozent >= 60 ? "Gut gemacht! Übe die Fehler noch einmal." :
      "Nicht schlimm. Lies die Regeln und versuch es nochmal. 🙂";

    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '">' + esc(f.name) + "</a> › Ergebnis</nav>" +
      '<section class="card ergebnis"><h1>' + quiz.richtig + " von " + gesamt + " richtig (" + prozent + " %)</h1>" +
      "<p>" + lob + "</p>" +
      (vollerTest ? "" : '<p class="hinweis">Das war eine Fehler-Runde. Sie zählt nicht als Bestergebnis.</p>') +
      belohnungHtml(belohnung, schonGemacht);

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

    var feiern = belohnung.perfekt || belohnung.levelAufstieg || belohnung.neueAbzeichen.length;
    if (feiern) {
      window.Effekte.konfetti(belohnung.perfekt || belohnung.levelAufstieg ? 160 : 80);
      window.Effekte.ton("fanfare");
    }
  }

  function belohnungHtml(b, wiederholung) {
    var html = '<div class="belohnung">' +
      '<p class="xp-gross">+' + b.xp + " XP" +
      (b.perfekt ? ' <span class="badge badge-gold">inkl. +' + window.Spiel.XP_BONUS_PERFEKT + " Bonus für 100 %</span>" : "") + "</p>" +
      (wiederholung ? '<p class="hinweis">Wiederholung: halbe Punkte.</p>' : "") +
      levelBalken(b.levelNachher);
    if (b.levelAufstieg) {
      html += '<p class="level-up">🎉 Level aufgestiegen: <b>Level ' + b.levelNachher.nr + " · " + esc(b.levelNachher.name) + "</b></p>";
    }
    if (b.serie.jokerEingesetzt) {
      html += '<p class="hinweis">🃏 Dein Wochen-Joker hat deine Serie gerettet: <b>' + b.serie.tage + " Tage</b> 🔥</p>";
    } else if (b.serie.verlaengert) {
      html += '<p class="serie-plus">🔥 Lern-Serie: <b>' + b.serie.tage + (b.serie.tage === 1 ? " Tag" : " Tage") + "</b></p>";
    }
    if (b.neueAbzeichen.length) {
      html += '<div class="neue-abzeichen"><p><b>Neues Abzeichen!</b></p>' + b.neueAbzeichen.map(function (a) {
        return '<div class="abzeichen erhalten neu"><span class="abz-icon" aria-hidden="true">' + a.icon + "</span><span><strong>" +
          esc(a.name) + "</strong><small>" + esc(a.text) + "</small></span></div>";
      }).join("") + "</div>";
    }
    return html + "</div>";
  }

  /* ---------- Router ---------- */

  function route() {
    var hash = location.hash.replace(/^#\/?/, "");
    var teile = hash.split("/").map(decodeURIComponent);
    quiz = null;
    Array.prototype.forEach.call(document.querySelectorAll(".konfetti"), function (k) { k.remove(); });

    if (!hash) app.innerHTML = seiteStart();
    else if (teile[0] === "fach") app.innerHTML = seiteFach(teile[1]);
    else if (teile[0] === "regeln") app.innerHTML = seiteRegeln(teile[1]);
    else if (teile[0] === "spick") app.innerHTML = seiteSpick(teile[1]);
    else if (teile[0] === "test") starteQuiz(teile[1]);
    else if (teile[0] === "erfolge") app.innerHTML = seiteErfolge();
    else if (teile[0] === "einstellungen") { app.innerHTML = seiteEinstellungen(); verbindeEinstellungen(); }
    else app.innerHTML = seiteNichtGefunden();

    if (!document.getElementById("eingabe")) app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  wendeEinstellungenAn();
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", wendeEinstellungenAn);
  }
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
