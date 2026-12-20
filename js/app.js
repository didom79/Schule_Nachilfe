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
    if (quelle === "lehrer") {
      return '<span class="badge badge-lehrer" title="' + esc(angabe || "Aus dem Material deines Lehrers") + '">Vom Lehrer' +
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
      .replace(/\s+([?!:;])/g, "$1")
      .replace(/[.!?]+$/, "")
      .trim();
    if (ohneLeerzeichen) t = t.replace(/\s/g, "").replace(/,/g, ".");
    return grossKlein ? t : t.toLowerCase();
  }

  function ohneAkzente(text) {
    return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // Welche Buchstaben mit Akzent fehlen oder falsch sind (z. B. "é, ç")
  function akzentHinweis(eingabe, loesung) {
    var a = normalisiere(eingabe, false).normalize("NFC");
    var b = normalisiere(loesung, false).normalize("NFC");
    if (a.length !== b.length) return "";
    var fehlt = [];
    for (var i = 0; i < b.length; i++) {
      if (a[i] !== b[i] && fehlt.indexOf(b[i]) === -1) fehlt.push(b[i]);
    }
    return fehlt.join(", ");
  }

  // Zahl mit halben Punkten, z. B. 7,5
  function zahlDe(n) { return String(Math.round(n * 2) / 2).replace(".", ","); }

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
        return { status: "akzent", loesung: antworten[j], akzente: akzentHinweis(eingabe, antworten[j]) };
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
      papaEmpfangenKarte() +
      (window.Teilen.sollErinnern(window.Teilen.zuletztGesendet(), new Date(), !!z.serie.letzterTag) ? papaSendenKarte(true) : "") +
      weiterKarte() + arbeitenStart() +
      fehlerBanner(meineFehler(z).length) +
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

  function arbeitenStart() {
    var liste = window.Plan.kommendeArbeiten(window.Plan.laden(), new Date()).slice(0, 3);
    if (!liste.length) return "";
    return '<h2 class="abschnitt">Klassenarbeiten</h2><div class="arbeiten">' + liste.map(arbeitKarte).join("") + "</div>";
  }

  function fehlerBanner(n) {
    if (!n) return "";
    return '<a class="card fehler-banner" href="#/fehler"><span class="abz-icon" aria-hidden="true">🛠️</span>' +
      "<span><strong>" + n + (n === 1 ? " Frage" : " Fragen") + " in „Meine Fehler“</strong>" +
      "<small>Kurz üben und ausbügeln →</small></span></a>";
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
    if (t.woerter) {
      html += '<section class="spick-block"><h2>Alle Wörter (' + t.woerter.length + ')</h2><table class="wortliste"><tbody>' +
        t.woerter.map(function (w) {
          return '<tr><td lang="' + (t.sprache || "fr") + '"><strong>' + esc(w.fr) + "</strong></td><td>" + esc(w.de) + "</td>" +
            '<td class="no-print">' + (kannSprechen ? '<button type="button" class="vorlesen" data-sprich="' + esc(window.Vokabeln.sprechText(w.fr)) + '" data-sprache="' + (t.sprache || "fr") + '" aria-label="Anhören">🔊</button>' : "") + "</td></tr>";
        }).join("") + "</tbody></table></section>";
    }
    (t.woerter ? [] : t.spickzettel || []).forEach(function (block) {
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

  /* ---------- Meine Fehler ---------- */

  function seiteFehler() {
    var liste = meineFehler();
    var noetig = window.Spiel.FEHLER_TAGE_NOETIG;
    var html = '<nav class="crumbs"><a href="#/">Start</a> › Meine Fehler</nav><h1>🛠️ Meine Fehler</h1>' +
      '<p class="hinweis">Jede falsch beantwortete Frage landet hier. Sie verschwindet erst, wenn du sie an ' + noetig +
      " verschiedenen Tagen richtig beantwortest. So sitzt es wirklich.</p>";
    if (!liste.length) {
      return html + '<section class="card leer-karte"><p class="gross-emoji">🎉</p><p><b>Keine offenen Fehler!</b></p>' +
        '<p class="hinweis">Mach einen Test. Was du falsch hast, kannst du hier später gezielt üben.</p>' +
        '<a class="btn" href="#/">Zu den Fächern</a></section>';
    }
    html += '<div class="actions"><a class="btn" href="#/fehler/ueben">Alle ' + liste.length + " üben</a></div>";
    window.FAECHER.forEach(function (f) {
      var vomFach = liste.filter(function (x) { return x.test.fach === f.id; });
      if (!vomFach.length) return;
      html += '<section class="card fehler-fach" style="--fach:' + f.farbe + '"><div class="fehler-fach-kopf">' +
        "<h2>" + f.icon + " " + esc(f.name) + ' <span class="badge badge-score">' + vomFach.length + "</span></h2>" +
        '<a class="btn btn-small" href="#/fehler/ueben/' + f.id + '">Üben</a></div><ul class="fehler-liste">' +
        vomFach.map(function (x) {
          var q = x.test.fragen[x.idx];
          var tage = x.eintrag.tage.length;
          return "<li><span>" + q.frage + '</span><br><small class="hinweis">' + esc(x.test.titel) + " · " +
            (tage ? "✅ " + tage + " von " + noetig + " Tagen richtig" : "seit " + datumDe(x.eintrag.seit)) + "</small></li>";
        }).join("") + "</ul></section>";
    });
    return html;
  }

  /* ---------- Eltern-Übersicht ---------- */

  var WOCHENTAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

  // fremd = Stand, der per Link von Yahyas Handy kam (siehe js/teilen.js); sonst die Daten dieses Geräts
  function seiteEltern(fremd) {
    var jetzt = fremd ? new Date(fremd.gesendet) : new Date();
    var z = fremd ? fremd.z : window.Spiel.laden();
    var fortschritt = fremd ? fremd.fortschritt : ladeFortschritt();
    var lv = window.Spiel.levelInfo(z.xp);
    var st = window.Spiel.serieStatus(z, jetzt);
    var fehler = meineFehler(z);
    var einst = window.Spiel.ladeEinstellungen();
    var name = fremd ? (fremd.name || "Yahya") : (einst.name || "");
    var arbeiten = fremd ? fremd.arbeiten : window.Plan.kommendeArbeiten(window.Plan.laden(), jetzt);

    // letzte 14 Tage
    var tage = [];
    for (var i = 13; i >= 0; i--) {
      var d = new Date(jetzt.getTime()); d.setDate(d.getDate() - i);
      var key = window.Spiel.tagKey(d);
      tage.push({ key: key, wt: WOCHENTAGE[d.getDay()], nr: d.getDate(), v: z.verlauf[key] || { tests: 0, richtig: 0, fragen: 0 } });
    }
    var max = Math.max(1, Math.max.apply(null, tage.map(function (t) { return t.v.tests; })));
    var woche = tage.slice(7).reduce(function (s, t) {
      s.tests += t.v.tests; s.richtig += t.v.richtig; s.fragen += t.v.fragen; if (t.v.tests) s.tage++; return s;
    }, { tests: 0, richtig: 0, fragen: 0, tage: 0 });

    var html = '<nav class="crumbs"><a href="#/">Start</a> › ' + (fremd ? "Lernstand von " + esc(name) : "Für Eltern") + "</nav>";
    if (fremd) {
      html += "<h1>👪 Lernstand von " + esc(name) + "</h1>" +
        '<p class="card papa-stand">📬 Stand vom <strong>' + esc(datumZeit(jetzt)) + "</strong>, per Link geschickt. " +
        "Neuere Punkte siehst du, wenn " + esc(name) + " wieder „An Papa senden“ drückt.</p>";
    } else {
      html += "<h1>👪 Übersicht für Eltern</h1>" +
        '<p class="hinweis">So übt ' + esc(name || "Ihr Kind") + ". Die Daten liegen nur auf diesem Gerät. " +
        "Mit „An Papa senden“ schickst du deinen Stand als Link, z. B. per WhatsApp.</p>" +
        papaSendenKarte(false) + papaEmpfangenKarte();
    }
    html += '<section class="eltern-zahlen">' +
      zahlKarte("Letzte 7 Tage", woche.tests + (woche.tests === 1 ? " Test" : " Tests"), "an " + woche.tage + " von 7 Tagen") +
      zahlKarte("Trefferquote (7 Tage)", woche.fragen ? Math.round(woche.richtig / woche.fragen * 100) + " %" : "–", woche.richtig + " von " + woche.fragen + " Fragen") +
      zahlKarte("Lern-Serie", "🔥 " + st.tage, "Rekord: " + (st.beste || 0) + " Tage") +
      zahlKarte("Level " + lv.nr, esc(lv.name), lv.xp + " XP") +
      zahlKarte("Offene Fehler", "🛠️ " + fehler.length, z.fehlerAusgebuegelt + " schon ausgebügelt") +
      zahlKarte("Zuletzt geübt", z.serie.letzterTag ? datumDe(z.serie.letzterTag) : "noch nie", Object.keys(z.abzeichen).length + " Abzeichen") +
      "</section>" +
      (arbeiten && arbeiten.length ? '<section class="card"><h2>Kommende Klassenarbeiten</h2><ul class="eltern-arbeiten">' +
        arbeiten.map(function (a) {
          var f = fach(a.fach) || { icon: "", name: a.fach };
          var t = window.Plan.tageBis(a.datum, new Date());
          return "<li>" + f.icon + " <strong>" + esc(a.titel) + "</strong> · " + esc(datumLang(a.datum)) +
            (t >= 0 ? " · " + window.Plan.countdownText(t) : " · vorbei") + "</li>";
        }).join("") + "</ul></section>" : "") +
      '<section class="card"><h2>Tests pro Tag (14 Tage)</h2><div class="verlauf" role="list">' +
      tage.map(function (t) {
        var h = Math.round(t.v.tests / max * 100);
        var label = datumDe(t.key) + ": " + t.v.tests + (t.v.tests === 1 ? " Test" : " Tests") +
          (t.v.fragen ? ", " + t.v.richtig + " von " + t.v.fragen + " richtig" : "");
        return '<div class="verlauf-tag" role="listitem" title="' + label + '" aria-label="' + label + '">' +
          '<span class="verlauf-zahl">' + (t.v.tests || "") + "</span>" +
          '<span class="verlauf-saeule"><span style="height:' + h + '%"></span></span>' +
          "<small>" + t.wt + "<br>" + t.nr + "</small></div>";
      }).join("") + "</div>" +
      (z.verlauf && Object.keys(z.verlauf).length ? "" : '<p class="hinweis">Der Verlauf wird ab jetzt aufgezeichnet.</p>') +
      "</section>" +
      '<h2 class="abschnitt">Ergebnisse pro Fach</h2>';

    window.FAECHER.forEach(function (f) {
      var tests = testsVon(f.id);
      if (!tests.length) return;
      var offen = fehler.filter(function (x) { return x.test.fach === f.id; }).length;
      html += '<section class="card eltern-fach" style="--fach:' + f.farbe + '">' +
        '<h3 class="fach-titel">' + f.icon + " " + esc(f.name) +
        (offen ? ' <span class="badge badge-extra">' + offen + " offene Fehler</span>" : "") + "</h3>" +
        '<div class="tabelle-wrap"><table class="tabelle"><thead><tr><th>Test</th><th>Bestes</th><th>Letztes</th><th>Versuche</th><th>Zuletzt</th></tr></thead><tbody>' +
        tests.map(function (t) {
          var p = fortschritt[t.id];
          if (!p) return "<tr><td>" + esc(t.titel) + '</td><td colspan="4" class="hinweis">noch nicht geübt</td></tr>';
          return "<tr><td>" + esc(t.titel) + "</td><td>" + noteBadge(p.best) + "</td><td>" + noteBadge(p.letzte != null ? p.letzte : p.best) +
            "</td><td>" + (p.versuche || 1) + "</td><td>" + (p.datum ? datumDe(window.Spiel.tagKey(new Date(p.datum))) : "–") + "</td></tr>";
        }).join("") + "</tbody></table></div></section>";
    });
    return html;
  }

  function datumZeit(d) {
    try { return d.toLocaleString("de-DE", { weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }) + " Uhr"; }
    catch (e) { return d.toISOString(); }
  }

  /* ----- An Papa senden ----- */

  function papaSendenKarte(erinnerung) {
    var zuletzt = window.Teilen.zuletztGesendet();
    return '<section class="card papa-senden' + (erinnerung ? " papa-erinnerung" : "") + '">' +
      '<span class="abz-icon" aria-hidden="true">📤</span><div>' +
      "<strong>" + (erinnerung ? "Schick Papa deinen Wochenstand!" : "Stand an Papa schicken") + "</strong>" +
      "<small>" + (zuletzt ? "Zuletzt geschickt am " + datumDe(zuletzt) + "." : "Noch nie geschickt.") +
      " Papa bekommt einen Link und sieht deine Punkte, Tests und Fehler.</small>" +
      '<div class="actions"><button type="button" class="btn" data-papa-senden disabled>📤 An Papa senden</button>' +
      '<button type="button" class="btn btn-ghost btn-small" data-papa-kopieren disabled>Link kopieren</button></div>' +
      '<p class="klein papa-info" aria-live="polite"></p></div></section>';
  }

  function papaEmpfangenKarte() {
    var p = window.Teilen.ladePapa();
    if (!p) return "";
    return '<a class="card aktion-karte" href="#/papa"><span class="abz-icon" aria-hidden="true">📬</span>' +
      "<span><strong>Geschickter Stand von " + esc(p.name || "Yahya") + "</strong>" +
      "<small>vom " + esc(datumZeit(new Date(p.gesendet))) + " · ansehen →</small></span></a>";
  }

  var papaLink = null;
  function papaText() {
    var einst = window.Spiel.ladeEinstellungen();
    var z = window.Spiel.laden();
    var lv = window.Spiel.levelInfo(z.xp);
    var st = window.Spiel.serieStatus(z, new Date());
    return "📚 Lernstand von " + (einst.name || "Yahya") + ": Level " + lv.nr + " (" + lv.name + "), " + z.xp + " XP, Serie " + st.tage +
      (st.tage === 1 ? " Tag" : " Tage") + ". Alles ansehen:";
  }

  function bereitePapaLinkVor() {
    var knoepfe = document.querySelectorAll("[data-papa-senden],[data-papa-kopieren]");
    if (!knoepfe.length) return;
    papaLink = null;
    var einst = window.Spiel.ladeEinstellungen();
    var daten = window.Teilen.paket({
      name: einst.name, z: window.Spiel.laden(), fortschritt: ladeFortschritt(), arbeiten: window.Plan.laden().arbeiten
    }, new Date());
    window.Teilen.kodieren(daten).then(function (code) {
      papaLink = location.origin + location.pathname + "#/papa/" + code;
      Array.prototype.forEach.call(document.querySelectorAll("[data-papa-senden],[data-papa-kopieren]"), function (b) { b.disabled = false; });
    }).catch(function () {
      Array.prototype.forEach.call(document.querySelectorAll(".papa-info"), function (p) { p.textContent = "Der Link konnte nicht erstellt werden."; });
    });
  }

  function papaInfo(text) {
    Array.prototype.forEach.call(document.querySelectorAll(".papa-info"), function (p) { p.textContent = text; });
  }

  function papaGesendet() {
    window.Teilen.merkeGesendet(new Date());
    var e = document.querySelector(".papa-erinnerung");
    if (e) e.classList.remove("papa-erinnerung");
  }

  // Muss direkt im Klick passieren (sonst blockt Safari das Teilen), darum ist der Link schon vorbereitet
  function papaSenden() {
    if (!papaLink) return;
    var text = papaText();
    if (navigator.share) {
      navigator.share({ title: "Lernstand", text: text, url: papaLink }).then(function () {
        papaGesendet(); papaInfo("✓ Geschickt!");
      }).catch(function () { /* abgebrochen */ });
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + papaLink), "_blank", "noopener");
      papaGesendet(); papaInfo("WhatsApp wurde geöffnet. Wähl Papa aus und schick die Nachricht ab.");
    }
  }

  function papaKopieren() {
    if (!papaLink) return;
    var text = papaText() + " " + papaLink;
    var fertig = function () { papaGesendet(); papaInfo("✓ Link kopiert. Füge ihn im Chat mit Papa ein."); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(fertig, function () { papaInfo(text); });
    else papaInfo(text);
  }

  function seitePapa(code) {
    if (!code) {
      var p = window.Teilen.ladePapa();
      app.innerHTML = p ? seiteEltern(p) :
        '<nav class="crumbs"><a href="#/">Start</a> › Lernstand</nav><h1>📬 Lernstand</h1>' +
        '<p class="leer">Hier ist noch kein Stand angekommen. Öffne den Link, den Yahya dir geschickt hat.</p>';
      return;
    }
    app.innerHTML = '<p class="leer">Lernstand wird geöffnet …</p>';
    window.Teilen.dekodieren(code).then(function (obj) {
      var alt = window.Teilen.ladePapa();
      if (!alt || alt.gesendet <= obj.gesendet) window.Teilen.speicherePapa(obj);
      history.replaceState(null, "", "#/papa");
      app.innerHTML = seiteEltern(obj);
    }).catch(function () {
      app.innerHTML = '<nav class="crumbs"><a href="#/">Start</a> › Lernstand</nav><h1>📬 Lernstand</h1>' +
        '<p class="leer">Dieser Link ist beschädigt oder unvollständig. Bitte lass ihn dir noch einmal schicken.</p>';
    });
  }

  function zahlKarte(titel, wert, unter) {
    return '<div class="card zahl"><span class="stat-label">' + titel + '</span><strong class="stat-wert">' + wert +
      "</strong><small>" + unter + "</small></div>";
  }

  function noteBadge(prozent) {
    var klasse = prozent >= 80 ? "badge-buch" : prozent >= 50 ? "badge-extra" : "badge-schlecht";
    return '<span class="badge ' + klasse + '">' + prozent + " %</span>";
  }

  /* ---------- Quiz ---------- */

  var quiz = null;

  function fehlerKey(t, idx) { return t.id + "#" + idx; }

  // Alle gültigen Einträge aus "Meine Fehler" als { test, idx, eintrag }
  function meineFehler(z) {
    z = z || window.Spiel.laden();
    return Object.keys(z.fehler).map(function (key) {
      var teile = key.split("#");
      var t = findTest(teile[0]);
      var idx = parseInt(teile[1], 10);
      if (!t || !t.fragen[idx]) return null;
      return { test: t, idx: idx, eintrag: z.fehler[key] };
    }).filter(Boolean);
  }

  function starteQuiz(testId, nurIndizes) {
    var t = findTest(testId);
    if (!t) { app.innerHTML = seiteNichtGefunden(); return; }
    var indizes = nurIndizes || (t.vokabeln ? vokabelRunde(t) : t.fragen.map(function (_, i) { return i; }));
    neuesQuiz({
      test: t,
      fragen: indizes.map(function (i) { return { test: t, idx: i }; }),
      fehlerRunde: !!nurIndizes,
      wiederholung: !!nurIndizes || !!ladeFortschritt()[testId]
    });
  }

  // Vokabeltest: zufällige Wörter, erst alle ankreuzen, dann alle schreiben
  function vokabelRunde(t) {
    var n = t.vokabeln.anzahl;
    var alle = [];
    for (var i = 0; i < n; i++) alle.push(i);
    var wahl = shuffle(alle).slice(0, t.vokabeln.runde || 10);
    return wahl.concat(shuffle(wahl).map(function (i) { return n + i; }));
  }

  function starteFehlerQuiz(fachId) {
    var liste = meineFehler().filter(function (f) { return !fachId || f.test.fach === fachId; });
    if (!liste.length) { app.innerHTML = seiteFehler(); return; }
    neuesQuiz({
      test: null,
      fach: fachId || null,
      fragen: shuffle(liste).slice(0, 15).map(function (f) { return { test: f.test, idx: f.idx }; }),
      fehlerRunde: true,
      meineFehlerRunde: true,
      wiederholung: true
    });
  }

  function neuesQuiz(daten) {
    quiz = Object.assign({ pos: 0, richtig: 0, falsch: [], beantwortet: false, optionen: null, ausgebuegelt: 0, hash: location.hash }, daten);
    zeigeFrage();
  }

  function aktuelle() { return quiz.fragen[quiz.pos]; }

  function crumbsQuiz(rest) {
    if (quiz.meineFehlerRunde) return '<nav class="crumbs"><a href="#/">Start</a> › <a href="#/fehler">Meine Fehler</a> › ' + rest + "</nav>";
    var f = fach(quiz.test.fach);
    return '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '">' + esc(f.name) + "</a> › " + rest + "</nav>";
  }

  /* ---------- Vorlesen (Sprachausgabe des Geräts) ---------- */

  var kannSprechen = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function sprachVon(t, q) {
    if (q.sprache === "fr" || q.sprache === "en") return q.sprache;
    if (q.sprache === "de" || t.vorlesen === false) return null;
    if (t.fach === "franzoesisch") return "fr";
    if (t.fach === "englisch") return "en";
    return null;
  }

  function nurText(html) {
    var d = document.createElement("div");
    d.innerHTML = String(html).replace(/<i>[\s\S]*?<\/i>/g, "");
    return d.textContent.replace(/\s+/g, " ").trim();
  }

  function loesungRoh(q) {
    if (q.typ === "auswahl") return nurText(q.optionen[q.richtig]);
    if (q.typ === "eingabe") return q.antworten[0];
    return null;
  }

  // Was vorgelesen wird: vorher = Aufgabe, nachher = Lösung bzw. vollständiger Satz
  function vorleseTexte(q) {
    if (q.vorlesen) return q.vorlesen;
    var loesung = loesungRoh(q);
    if (/_{2,}/.test(q.frage)) {
      var satz = nurText(q.frage);
      var luecken = satz.match(/_{2,}/g).length;
      var teile = loesung ? loesung.split("…").map(function (s) { return s.trim(); }) : [];
      var i = 0;
      var voll = loesung ? satz.replace(/_{2,}/g, function () {
        var teil = teile.length === luecken ? teile[i++] : loesung;
        return teil;
      }) : null;
      return { vorher: satz.replace(/_{2,}/g, " … "), nachher: voll };
    }
    if (q.typ === "wahrfalsch") {
      var zitat = q.frage.match(/„([^“]+)“/);
      // Nach der Antwort nicht vorlesen: der Satz kann absichtlich falsch sein
      return { vorher: zitat ? zitat[1] : null, nachher: null };
    }
    var fett = q.frage.match(/<b>([^<]+)<\/b>/);
    return { vorher: fett ? fett[1] : null, nachher: loesung };
  }

  function sprich(text, sprache) {
    if (!kannSprechen || !text) return;
    var synth = window.speechSynthesis;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = sprache === "fr" ? "fr-FR" : "en-GB";
    var stimme = synth.getVoices().filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(sprache) === 0; });
    var genau = stimme.filter(function (v) { return v.lang.replace("_", "-") === u.lang; });
    if (genau.length || stimme.length) u.voice = (genau[0] || stimme[0]);
    u.rate = 0.9;
    synth.speak(u);
  }

  function lautsprecher(id, label) {
    return '<button type="button" class="vorlesen" id="' + id + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">🔊</button>';
  }

  function zeigeFrage() {
    var item = aktuelle();
    var t = item.test;
    var f = fach(t.fach);
    var q = t.fragen[item.idx];
    quiz.beantwortet = false;
    var sprache = kannSprechen ? sprachVon(t, q) : null;
    var lesen = sprache ? vorleseTexte(q) : {};

    var fortschritt = Math.round((quiz.pos / quiz.fragen.length) * 100);
    var html = crumbsQuiz(quiz.meineFehlerRunde ? "Üben" : esc(t.titel)) +
      '<div class="progress" role="progressbar" aria-valuenow="' + fortschritt + '" aria-valuemin="0" aria-valuemax="100">' +
      '<div style="width:' + fortschritt + '%;background:' + f.farbe + '"></div></div>' +
      '<p class="zaehler">Frage ' + (quiz.pos + 1) + " von " + quiz.fragen.length +
      (quiz.meineFehlerRunde ? " · " + f.icon + " " + esc(f.name) + ": " + esc(t.titel) : "") +
      (q.quelle && q.quelle !== t.quelle ? " · " + quelleBadge(q.quelle, q.quellenangabe) : "") + "</p>" +
      (quiz.fortgesetzt ? '<p class="weiter-hinweis">▶️ Du machst da weiter, wo du aufgehört hast. <button type="button" class="link-btn" id="vonvorn-btn">↺ Von vorn anfangen</button></p>' : "") +
      '<form class="card frage" id="frage-form" autocomplete="off">' +
      '<div class="frage-kopf"><h2 class="frage-text">' + q.frage + "</h2>" +
      (lesen.vorher ? lautsprecher("vorlesen-frage", "Vorlesen") : "") + "</div>";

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
    quiz.fortgesetzt = false;
    merkeQuiz(0);
    var vonVornBtn = document.getElementById("vonvorn-btn");
    if (vonVornBtn) vonVornBtn.addEventListener("click", vonVorn);

    var form = document.getElementById("frage-form");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (quiz.beantwortet) { weiter(); } else { auswerten(); }
    });

    var vorBtn = document.getElementById("vorlesen-frage");
    if (vorBtn) vorBtn.addEventListener("click", function () { sprich(lesen.vorher, sprache); });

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
    var item = aktuelle();
    var t = item.test;
    var idx = item.idx;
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

    // In "Meine Fehler" merken bzw. abhaken
    var z = window.Spiel.laden();
    var merk = window.Spiel.antwortGemerkt(z, fehlerKey(t, idx), ergebnis.status === "richtig", new Date());
    window.Spiel.speichern(z);
    if (merk.entfernt) quiz.ausgebuegelt++;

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
      quiz.falsch.push(item);
      quiz.richtig += 0.5;
      window.Effekte.ton("falsch");
      kopf = '<p class="fast">🟡 Fast! ' + (ergebnis.akzente ? "Akzent fehlt oder ist falsch: <strong>" + esc(ergebnis.akzente) + "</strong>. " : "Achte auf Akzente und Sonderzeichen (é, è, ç, ä, ö …). ") +
        "Richtig geschrieben: <strong>" + loesungText + '</strong> <span class="xp-plus">zählt halb</span></p>';
    } else if (ergebnis.status === "gross") {
      quiz.falsch.push(item);
      window.Effekte.ton("falsch");
      kopf = '<p class="fast">🟡 Fast! Achte auf Groß- und Kleinschreibung. Richtig: <strong>' + loesungText + "</strong></p>";
    } else {
      quiz.falsch.push(item);
      window.Effekte.ton("falsch");
      kopf = '<p class="nok">❌ Leider falsch. Richtig ist: <strong>' + loesungText + "</strong></p>";
    }

    var merkText = "";
    if (merk.entfernt) merkText = '<p class="merk merk-weg">🛠️ Ausgebügelt! Diese Frage ist aus „Meine Fehler“ raus.</p>';
    else if (merk.heuteSchon) merkText = '<p class="merk">🛠️ Gut! Noch an einem anderen Tag richtig, dann ist sie aus „Meine Fehler“ raus.</p>';
    else if (merk.neu) merkText = '<p class="merk">📌 Kommt in „Meine Fehler“, damit du sie später nochmal übst.</p>';

    var sprache = kannSprechen ? sprachVon(t, q) : null;
    var nachher = sprache ? vorleseTexte(q).nachher : null;

    var regelLink = (typeof q.regel === "number" && t.regeln && t.regeln[q.regel])
      ? '<details class="regel-mini"><summary>Regel: ' + esc(t.regeln[q.regel].titel) + "</summary><p>" + t.regeln[q.regel].text + "</p></details>"
      : "";

    fb.className = "feedback feedback-" + ergebnis.status;
    fb.innerHTML = kopf +
      (nachher ? '<p class="anhoeren">' + lautsprecher("vorlesen-loesung", "Lösung anhören") + ' <span lang="' + sprache + '">' + esc(nachher) + "</span></p>" : "") +
      (q.erklaerung ? '<p class="erklaerung">' + q.erklaerung + "</p>" : "") + regelLink + merkText;

    var losBtn = document.getElementById("vorlesen-loesung");
    if (losBtn) losBtn.addEventListener("click", function () { sprich(nachher, sprache); });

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

    merkeQuiz(1);

    var btn = document.getElementById("pruefen-btn");
    btn.textContent = quiz.pos + 1 < quiz.fragen.length ? "Weiter →" : "Ergebnis ansehen";
    btn.focus();
  }

  function weiter() {
    if (kannSprechen) window.speechSynthesis.cancel();
    quiz.pos++;
    if (quiz.pos < quiz.fragen.length) { zeigeFrage(); window.scrollTo(0, 0); }
    else zeigeErgebnis();
  }

  function loesungAnzeige(q) {
    return q.typ === "auswahl" ? q.optionen[q.richtig] :
      q.typ === "wahrfalsch" ? (q.richtig ? "Richtig" : "Falsch") :
      q.typ === "zahl" ? String(q.richtig).replace(".", ",") : esc(q.antworten[0]);
  }

  function zeigeErgebnis() {
    var t = quiz.test;
    var gesamt = quiz.fragen.length;
    var prozent = Math.round((quiz.richtig / gesamt) * 100);
    var vokabelTest = t && t.vokabeln && !quiz.fehlerRunde;
    var vollerTest = !quiz.fehlerRunde;
    var schonGemacht = quiz.wiederholung;
    if (vollerTest) speichereErgebnis(t.id, quiz.richtig, gesamt);
    if (quiz.hash) window.Plan.setzeQuizStand(quiz.hash, null);

    var z = window.Spiel.laden();
    var belohnung = window.Spiel.testAbgeschlossen(z, {
      fach: t ? t.fach : quiz.fach, richtig: quiz.richtig, gesamt: gesamt,
      vollerTest: vollerTest, wiederholung: schonGemacht
    }, new Date(), faecherMitTests());
    window.Spiel.speichern(z);
    aktualisiereTopbar();

    var lob = prozent === 100 ? "Perfekt! 🏆" :
      prozent >= 80 ? "Sehr gut! 💪" :
      prozent >= 60 ? "Gut gemacht! Übe die Fehler noch einmal." :
      "Nicht schlimm. Lies die Regeln und versuch es nochmal. 🙂";

    var html = crumbsQuiz("Ergebnis") +
      '<section class="card ergebnis"><h1>' + zahlDe(quiz.richtig) + " von " + gesamt + " richtig (" + prozent + " %)</h1>" +
      "<p>" + lob + "</p>" +
      (quiz.meineFehlerRunde ? '<p class="hinweis">Fehler-Training: ' + quiz.ausgebuegelt + (quiz.ausgebuegelt === 1 ? " Frage" : " Fragen") +
        " ausgebügelt. Noch " + meineFehler(z).length + " in „Meine Fehler“.</p>"
        : vollerTest ? "" : '<p class="hinweis">Das war eine Fehler-Runde. Sie zählt nicht als Bestergebnis.</p>') +
      belohnungHtml(belohnung, schonGemacht);

    if (quiz.falsch.length) {
      html += "<h2>Das solltest du nochmal anschauen</h2><ul class=\"fehler-liste\">" +
        quiz.falsch.map(function (it) {
          var q = it.test.fragen[it.idx];
          return "<li><span>" + q.frage + "</span><br><strong>Lösung:</strong> " + loesungAnzeige(q) + "</li>";
        }).join("") + "</ul>";
    }

    var restFehler = meineFehler(z).length;
    html += '<div class="actions">';
    if (quiz.meineFehlerRunde) {
      html += (restFehler ? '<button class="btn" id="fehler-weiter-btn">Weiter Fehler üben</button>' : "") +
        '<a class="btn btn-ghost" href="#/fehler">Meine Fehler</a><a class="btn btn-ghost" href="#/">Start</a>';
    } else {
      var f = fach(t.fach);
      html += (quiz.falsch.length ? '<button class="btn" id="fehler-btn">Nur Fehler wiederholen</button>' : "") +
        '<button class="btn btn-ghost" id="nochmal-btn">' + (vokabelTest ? "Neue Runde mit anderen Wörtern" : "Ganzen Test nochmal") + "</button>" +
        '<a class="btn btn-ghost" href="#/spick/' + esc(t.id) + '">Spickzettel</a>' +
        '<a class="btn btn-ghost" href="#/fach/' + f.id + '">Zurück zum Fach</a>';
    }
    html += "</div></section>";

    app.innerHTML = html;
    var falsch = quiz.falsch.map(function (it) { return it.idx; });
    var fachAuswahl = quiz.fach;
    var fehlerBtn = document.getElementById("fehler-btn");
    if (fehlerBtn) fehlerBtn.addEventListener("click", function () { starteQuiz(t.id, falsch); });
    var nochmalBtn = document.getElementById("nochmal-btn");
    if (nochmalBtn) nochmalBtn.addEventListener("click", function () { starteQuiz(t.id); });
    var weiterBtn = document.getElementById("fehler-weiter-btn");
    if (weiterBtn) weiterBtn.addEventListener("click", function () { starteFehlerQuiz(fachAuswahl); });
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

  /* ---------- Kapitel, Hausaufgabe, Klassenarbeit ---------- */

  function buchVon(fachId) { return (window.KAPITEL || {})[fachId] || null; }
  function kapitelVon(fachId) { var b = buchVon(fachId); return b ? b.kapitel : []; }

  function findKapitel(id) {
    var K = window.KAPITEL || {};
    for (var fid in K) {
      var k = K[fid].kapitel.find(function (x) { return x.id === id; });
      if (k) return Object.assign({ fach: fid }, k);
    }
    return null;
  }

  function bauplaeneVon(kapId) {
    return (window.BAUPLAENE || []).filter(function (bp) { return bp.kapitel === kapId; });
  }
  function findBauplan(id) {
    return (window.BAUPLAENE || []).find(function (bp) { return bp.id === id; });
  }
  function testsVonKapitel(kapId) {
    return window.TESTS.filter(function (t) { return t.kapitel === kapId; });
  }

  function aktuellesKapitel(fachId) {
    var p = window.Plan.laden();
    return p.aktuell[fachId] || (buchVon(fachId) || {}).aktuell || null;
  }

  function findArbeit(id) {
    return window.Plan.laden().arbeiten.find(function (a) { return a.id === id; });
  }

  function datumLang(key) {
    var p = String(key).split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    try { return d.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" }); }
    catch (e) { return datumDe(key); }
  }

  function testKarte(t, p, mitKapitel) {
    var kap = mitKapitel && t.kapitel ? findKapitel(t.kapitel) : null;
    return '<li class="card test-card">' +
      "<div><h2>" + esc(t.titel) + "</h2>" +
      "<p>" + esc(t.beschreibung || "") + "</p>" +
      (kap ? '<span class="badge badge-kapitel">Kap. ' + esc(kap.nr) + ": " + esc(kap.titel) + "</span> " : "") +
      quelleBadge(t.quelle, t.quellenangabe) +
      (p ? ' <span class="badge badge-score">Bestes Ergebnis: ' + p.best + " %</span>" : "") +
      "</div>" +
      '<div class="actions">' +
      '<a class="btn" href="#/test/' + esc(t.id) + '">Test starten</a>' +
      '<a class="btn btn-ghost" href="#/regeln/' + esc(t.id) + '">Regeln</a>' +
      '<a class="btn btn-ghost" href="#/spick/' + esc(t.id) + '">Spickzettel</a>' +
      "</div></li>";
  }

  function bauplanKarte(bp) {
    var hak = (window.Plan.laden().bauplaene[bp.id] || []).length;
    return '<li class="card test-card bauplan-karte">' +
      "<div><h2>✍️ " + esc(bp.titel) + "</h2><p>" + esc(bp.ziel) + "</p>" +
      quelleBadge(bp.quelle, bp.quellenangabe) +
      ' <span class="badge">Bauplan + Checkliste' + (hak ? " · " + hak + "/" + bp.checkliste.length + " abgehakt" : "") + "</span></div>" +
      '<div class="actions"><a class="btn" href="#/bauplan/' + esc(bp.id) + '">Bauplan öffnen</a></div></li>';
  }

  function fachFehlerBanner(f) {
    var offen = meineFehler().filter(function (x) { return x.test.fach === f.id; }).length;
    if (!offen) return "";
    return '<a class="card fehler-banner" href="#/fehler/ueben/' + f.id + '"><span class="abz-icon" aria-hidden="true">🛠️</span>' +
      "<span><strong>" + offen + (offen === 1 ? " Frage" : " Fragen") + " aus " + esc(f.name) + " in „Meine Fehler“</strong>" +
      "<small>Jetzt üben →</small></span></a>";
  }

  function seiteFach(fachId, tab) {
    var f = fach(fachId);
    if (!f) return seiteNichtGefunden();
    var hatKapitel = kapitelVon(fachId).length > 0;
    if (tab !== "hausaufgabe" && tab !== "klassenarbeit") tab = hatKapitel ? "hausaufgabe" : "klassenarbeit";
    function reiter(id, titel, unter) {
      var aktiv = tab === id;
      return '<a role="tab" aria-selected="' + aktiv + '" class="reiter' + (aktiv ? " aktiv" : "") + '" href="#/fach/' + f.id + "/" + id + '">' +
        "<strong>" + titel + "</strong><small>" + unter + "</small></a>";
    }
    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › ' + esc(f.name) + "</nav>" +
      '<h1 class="fach-titel" style="--fach:' + f.farbe + '">' + f.icon + " " + esc(f.name) + "</h1>" +
      '<p class="unterzeile">Was willst du machen?</p>' +
      '<div class="reiter-leiste" role="tablist" style="--fach:' + f.farbe + '">' +
      reiter("hausaufgabe", "📝 Hausaufgabe", "Üben zum Kapitel, das gerade dran ist") +
      reiter("klassenarbeit", "🎯 Klassenarbeit vorbereiten", "Checkliste, Termin und Tests") +
      "</div>" + fachFehlerBanner(f);
    html += tab === "hausaufgabe" ? fachHausaufgabe(f) : fachKlassenarbeit(f);
    return html;
  }

  function fachHausaufgabe(f) {
    var buch = buchVon(f.id);
    if (!buch) {
      return '<p class="leer">Für ' + esc(f.name) + " fehlt noch das Inhaltsverzeichnis vom Buch. Schick ein Foto davon, " +
        "dann erscheinen hier alle Kapitel mit Übungen. Bis dahin findest du die Tests unter „Klassenarbeit vorbereiten“.</p>";
    }
    var akt = aktuellesKapitel(f.id);
    var fortschritt = ladeFortschritt();
    var html = '<p class="unterzeile">📚 ' + esc(buch.buch) + ". Öffne das Kapitel, das ihr gerade im Unterricht habt.</p>" +
      '<div class="kapitel-liste">';
    buch.kapitel.forEach(function (k) {
      var tests = testsVonKapitel(k.id);
      var bps = bauplaeneVon(k.id);
      var n = tests.length + bps.length;
      var istAkt = k.id === akt;
      html += '<details class="card kapitel' + (istAkt ? " kapitel-aktuell" : "") + '" id="kap-' + esc(k.id) + '"' + (istAkt ? " open" : "") + ">" +
        '<summary><span class="kap-nr">' + esc(k.nr) + '</span><span class="kap-titel"><strong>' + esc(k.titel) + "</strong>" +
        "<small>ab S. " + k.seite + " · " + (n ? n + (n === 1 ? " Übung" : " Übungen") : "noch keine Übung") + "</small></span>" +
        (istAkt ? '<span class="badge badge-aktuell">Gerade dran</span>' : "") + "</summary>" +
        '<div class="kapitel-inhalt">' +
        (k.abschnitte && k.abschnitte.length ? '<ul class="abschnitte">' + k.abschnitte.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "");
      if (n) {
        html += '<ul class="test-liste">' + tests.map(function (t) { return testKarte(t, fortschritt[t.id]); }).join("") +
          bps.map(bauplanKarte).join("") + "</ul>";
      } else {
        html += '<p class="leer klein">Zu diesem Kapitel gibt es noch keine Übung. Schick ein Foto der Buchseiten (ab S. ' + k.seite + "), dann kommt eine dazu.</p>";
      }
      if (!istAkt) html += '<button type="button" class="btn btn-ghost btn-small" data-aktuell="' + esc(k.id) + '">📌 Das haben wir gerade</button>';
      html += "</div></details>";
    });
    return html + "</div>";
  }

  function arbeitKarte(a) {
    var f = fach(a.fach);
    var heute = new Date();
    var tage = window.Plan.tageBis(a.datum, heute);
    var v = window.Plan.tagesVorschlag(a, window.TESTS, ladeFortschritt(), heute);
    return '<a class="card arbeit-karte" style="--fach:' + f.farbe + '" href="#/arbeit/' + esc(a.id) + '">' +
      '<span class="countdown"><strong>' + (tage === 0 ? "Heute" : tage) + "</strong><small>" + (tage === 0 ? "" : tage === 1 ? "Tag" : "Tage") + "</small></span>" +
      "<span><strong>" + f.icon + " " + esc(a.titel) + " " + window.Plan.countdownText(tage) + "</strong>" +
      "<small>" + esc(datumLang(a.datum)) +
      (v ? " · Heute: " + (v.erledigt ? "✓ schon geübt" : esc(v.test.titel)) : " · noch keine Tests zu den Themen") + "</small></span></a>";
  }

  function fachKlassenarbeit(f) {
    var plan = window.Plan.laden();
    var fortschritt = ladeFortschritt();
    var arbeiten = window.Plan.kommendeArbeiten(plan, new Date()).filter(function (a) { return a.fach === f.id; });
    var html = "";
    if (buchVon(f.id)) {
      html += '<a class="card aktion-karte" href="#/arbeit/neu/' + f.id + '"><span class="abz-icon" aria-hidden="true">📷</span>' +
        "<span><strong>Checkliste fotografieren</strong><small>Die App erkennt die Themen der Arbeit und schlägt passende Tests vor.</small></span></a>";
    } else {
      html += '<p class="hinweis">Checkliste fotografieren geht hier, sobald das Inhaltsverzeichnis für ' + esc(f.name) + " da ist.</p>";
    }
    if (arbeiten.length) {
      html += '<h2 class="abschnitt">Deine Arbeiten</h2><div class="arbeiten">' + arbeiten.map(arbeitKarte).join("") + "</div>";
    }
    html += lehrerPlaeneVon(f.id).map(lehrerPlanKarte).join("");
    var bps = (window.BAUPLAENE || []).filter(function (bp) { return bp.fach === f.id; });
    if (bps.length) html += '<h2 class="abschnitt">Schreibaufgaben</h2><ul class="test-liste">' + bps.map(bauplanKarte).join("") + "</ul>";
    var tests = testsVon(f.id).slice().sort(function (a, b) { return (a.kapitel || "zz") < (b.kapitel || "zz") ? -1 : 1; });
    html += '<h2 class="abschnitt">Alle Tests</h2>';
    if (!tests.length) {
      return html + '<p class="leer">Hier gibt es noch keine Tests. Schick ein Foto von Buchseite, Checkliste oder Arbeitsblatt, dann kommt ein Test dazu.</p>';
    }
    html += '<ul class="test-liste">' + tests.map(function (t) { return testKarte(t, fortschritt[t.id], true); }).join("") + "</ul>";
    return html;
  }

  /* ----- So ist die Arbeit aufgebaut (nach Unterlagen vom Lehrer, content/englisch-unit2.js) ----- */

  function lehrerPlaeneVon(fachId) {
    return (window.LEHRERPLAENE || []).filter(function (lp) { return lp.fach === fachId; });
  }

  function lehrerPlanKarte(lp) {
    var fortschritt = ladeFortschritt();
    var hakAlle = window.Plan.laden().bauplaene;
    return '<section class="card lehrer-plan"><h2>🧭 ' + esc(lp.titel) + "</h2>" +
      "<p>" + quelleBadge("lehrer", lp.quellenangabe) + (lp.datum ? ' <span class="badge badge-kapitel">Termin: ' + esc(datumDe(lp.datum)) + "</span>" : "") + "</p>" +
      (lp.text ? '<p class="klein">' + lp.text + "</p>" : "") +
      '<ul class="lehrer-teile">' + lp.teile.map(function (teil) {
        return "<li><strong>" + esc(teil.titel) + "</strong>" + (teil.text ? "<small>" + teil.text + "</small>" : "") +
          '<span class="lehrer-links">' + teil.ids.map(function (id) {
            var t = findTest(id);
            if (t) {
              var p = fortschritt[id];
              return '<a class="chip' + (p ? " chip-ok" : "") + '" href="#/test/' + esc(id) + '">' + (p ? "✓ " : "") + esc(t.titel.replace(/^Vokabeln: /, "📚 ")) +
                (p ? " · " + p.best + " %" : "") + "</a>";
            }
            var bp = findBauplan(id);
            if (bp) {
              var n = (hakAlle[id] || []).length;
              return '<a class="chip' + (n === bp.checkliste.length ? " chip-ok" : "") + '" href="#/bauplan/' + esc(id) + '">✍️ ' + esc(bp.titel) + "</a>";
            }
            return "";
          }).join("") + "</span></li>";
      }).join("") + "</ul></section>";
  }

  /* ----- Neue Klassenarbeit: Checkliste fotografieren ----- */

  function seiteArbeitNeu(fachId, alt) {
    var f = fach(fachId);
    if (!f) return seiteNichtGefunden();
    var kaps = kapitelVon(fachId);
    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '/klassenarbeit">' + esc(f.name) + "</a> › " +
      (alt ? "Arbeit bearbeiten" : "Neue Klassenarbeit") + "</nav>" +
      '<h1 class="fach-titel" style="--fach:' + f.farbe + '">' + f.icon + " " + (alt ? "Arbeit bearbeiten" : "Neue Klassenarbeit") + "</h1>";
    if (!kaps.length) {
      return html + '<p class="leer">Für ' + esc(f.name) + " fehlt noch das Inhaltsverzeichnis. Schick ein Foto davon, dann geht es hier los.</p>";
    }
    var heute = window.Plan.tagKey(new Date());
    html += '<section class="card schritt"><h2><span class="schritt-nr">1</span> Checkliste fotografieren</h2>' +
      "<p>Mach ein Foto von der Checkliste für die Arbeit (gern auch mehrere). Die Schrift wird auf deinem Gerät erkannt, das Foto wird nirgends hochgeladen.</p>" +
      '<label class="btn" for="foto-input">📷 Foto aufnehmen oder auswählen</label>' +
      '<input id="foto-input" class="unsichtbar" type="file" accept="image/*" multiple>' +
      '<div id="ocr-status" class="ocr-status" hidden><p id="ocr-meldung">Texterkennung wird geladen …</p>' +
      '<div class="progress"><div id="ocr-balken" style="width:0%;background:' + f.farbe + '"></div></div></div>' +
      '<details id="ocr-details"' + (alt && alt.text ? "" : "") + "><summary>Erkannter Text</summary>" +
      '<p class="klein">Stimmt etwas nicht? Du kannst den Text verbessern oder Themen selbst eintippen.</p>' +
      '<textarea id="ocr-ergebnis" rows="7" spellcheck="false">' + esc(alt && alt.text ? alt.text : "") + "</textarea>" +
      '<button type="button" class="btn btn-ghost btn-small" id="abgleich-btn">Themen neu erkennen</button></details></section>' +
      '<section class="card schritt"><h2><span class="schritt-nr">2</span> Welche Themen kommen dran?</h2>' +
      '<p id="erkannt-info" class="klein">Ohne Foto geht es auch: Kreuz die Themen einfach an.</p><div class="kapitel-wahl">' +
      kaps.map(function (k) {
        var n = testsVonKapitel(k.id).length + bauplaeneVon(k.id).length;
        var an = alt && alt.kapitel.indexOf(k.id) !== -1;
        return '<label class="option kapitel-option"><input type="checkbox" name="kap" value="' + esc(k.id) + '"' + (an ? " checked" : "") + ">" +
          "<span><strong>" + esc(k.nr) + " · " + esc(k.titel) + "</strong>" +
          '<small>' + (n ? n + (n === 1 ? " Übung" : " Übungen") : "noch kein Test") + '<span class="treffer" id="treffer-' + esc(k.id) + '"></span></small></span></label>';
      }).join("") + "</div></section>" +
      '<section class="card schritt"><h2><span class="schritt-nr">3</span> Wann ist die Arbeit?</h2>' +
      '<div class="felder"><label class="feld">Datum <input type="date" id="arbeit-datum" min="' + heute + '" value="' + esc(alt ? alt.datum : "") + '"></label>' +
      '<label class="feld">Name <input type="text" id="arbeit-titel" maxlength="40" value="' + esc(alt ? alt.titel : f.name + "-Arbeit") + '"></label></div></section>' +
      '<div id="arbeit-fehler" class="feedback" aria-live="polite"></div>' +
      '<div class="actions"><button type="button" class="btn" id="arbeit-speichern">Speichern</button>' +
      '<a class="btn btn-ghost" href="' + (alt ? "#/arbeit/" + esc(alt.id) : "#/fach/" + f.id + "/klassenarbeit") + '">Abbrechen</a></div>';
    return html;
  }

  var tesseractLaden = null;
  function ladeTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (!tesseractLaden) {
      tesseractLaden = new Promise(function (ok, nein) {
        var s = document.createElement("script");
        s.src = "vendor/tesseract/tesseract.min.js";
        s.onload = function () { ok(window.Tesseract); };
        s.onerror = function () { tesseractLaden = null; nein(new Error("Texterkennung konnte nicht geladen werden")); };
        document.head.appendChild(s);
      });
    }
    return tesseractLaden;
  }

  // Foto verkleinern (schneller und genauer), als Canvas
  function fotoAlsCanvas(datei) {
    return new Promise(function (ok, nein) {
      var url = URL.createObjectURL(datei);
      var img = new Image();
      img.onload = function () {
        var max = 2200;
        var f = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement("canvas");
        c.width = Math.round(img.naturalWidth * f);
        c.height = Math.round(img.naturalHeight * f);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok(c);
      };
      img.onerror = function () { URL.revokeObjectURL(url); nein(new Error("Das Foto konnte nicht geöffnet werden")); };
      img.src = url;
    });
  }

  function erkenneFotos(dateien, status) {
    function abs(p) { return new URL(p, location.href).href; }
    var worker = null;
    var nr = 0;
    status("Texterkennung wird geladen … (beim ersten Mal ca. 6 MB, danach geht es ohne Internet)", 0);
    return ladeTesseract().then(function (T) {
      return T.createWorker(["deu", "eng", "fra"], 1, {
        workerPath: abs("vendor/tesseract/worker.min.js"),
        corePath: abs("vendor/tesseract/core"),
        langPath: abs("vendor/tesseract/lang"),
        logger: function (m) {
          if (m.status === "recognizing text") {
            status("Schrift wird erkannt" + (dateien.length > 1 ? " (Foto " + nr + " von " + dateien.length + ")" : "") + " …", m.progress);
          } else if (typeof m.progress === "number") {
            status("Texterkennung wird geladen …", m.progress);
          }
        }
      });
    }).then(function (w) {
      worker = w;
      var texte = [];
      return dateien.reduce(function (kette, datei) {
        return kette.then(function () {
          nr++;
          return fotoAlsCanvas(datei).then(function (c) { return worker.recognize(c); })
            .then(function (r) { texte.push(r.data.text); });
        });
      }, Promise.resolve()).then(function () { return texte.join("\n"); });
    }).finally(function () {
      if (worker) worker.terminate();
    });
  }

  function verbindeArbeitNeu(fachId, alt) {
    var kaps = kapitelVon(fachId);
    if (!kaps.length) return;
    var input = document.getElementById("foto-input");
    var statusBox = document.getElementById("ocr-status");
    var meldung = document.getElementById("ocr-meldung");
    var balken = document.getElementById("ocr-balken");
    var textFeld = document.getElementById("ocr-ergebnis");
    var details = document.getElementById("ocr-details");
    var info = document.getElementById("erkannt-info");

    var fertig = false;
    function status(text, anteil) {
      if (fertig) return;
      statusBox.hidden = false;
      meldung.textContent = text;
      balken.style.width = Math.round((anteil || 0) * 100) + "%";
    }

    function abgleichen() {
      var erg = window.Erkennung.abgleichen(textFeld.value, kaps);
      Array.prototype.forEach.call(document.querySelectorAll(".treffer"), function (s) { s.textContent = ""; });
      var anzahl = 0;
      erg.forEach(function (e) {
        if (!e.vorschlag) return;
        anzahl++;
        var cb = document.querySelector('input[name="kap"][value="' + e.kapitel.id + '"]');
        if (cb) cb.checked = true;
        var tr = document.getElementById("treffer-" + e.kapitel.id);
        if (tr) tr.textContent = " · erkannt: " + e.treffer.slice(0, 3).join(", ");
      });
      info.textContent = anzahl
        ? "✅ " + anzahl + (anzahl === 1 ? " Thema" : " Themen") + " erkannt und angekreuzt. Prüf kurz, ob alles stimmt."
        : "Ich habe kein Kapitel sicher erkannt. Kreuz die Themen bitte selbst an.";
      info.className = anzahl ? "ok" : "hinweis";
    }

    input.addEventListener("change", function () {
      var dateien = Array.prototype.slice.call(input.files || []);
      if (!dateien.length) return;
      fertig = false;
      input.disabled = true;
      erkenneFotos(dateien, status).then(function (text) {
        status("Fertig! Text erkannt.", 1);
        fertig = true;
        textFeld.value = text.trim();
        details.open = true;
        abgleichen();
      }).catch(function (err) {
        console.warn("Texterkennung:", err);
        status("Das hat nicht geklappt (" + (err && err.message ? err.message : "Fehler") + "). Beim ersten Mal braucht die Erkennung Internet. Du kannst die Themen auch selbst ankreuzen.", 0);
      }).finally(function () {
        input.disabled = false;
        input.value = "";
      });
    });

    document.getElementById("abgleich-btn").addEventListener("click", abgleichen);

    document.getElementById("arbeit-speichern").addEventListener("click", function () {
      var fb = document.getElementById("arbeit-fehler");
      var datum = document.getElementById("arbeit-datum").value;
      var titel = document.getElementById("arbeit-titel").value.trim() || fach(fachId).name + "-Arbeit";
      var gewaehlt = Array.prototype.map.call(document.querySelectorAll('input[name="kap"]:checked'), function (c) { return c.value; });
      if (!gewaehlt.length) { fb.innerHTML = '<p class="hinweis">Kreuz mindestens ein Thema an.</p>'; return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(datum)) { fb.innerHTML = '<p class="hinweis">Trag noch das Datum der Arbeit ein.</p>'; return; }
      var plan = window.Plan.laden();
      var reihenfolge = kaps.map(function (k) { return k.id; });
      gewaehlt.sort(function (a, b) { return reihenfolge.indexOf(a) - reihenfolge.indexOf(b); });
      var eintrag = {
        id: alt ? alt.id : window.Plan.neueId(),
        fach: fachId, titel: titel, datum: datum, kapitel: gewaehlt,
        text: textFeld.value.slice(0, 3000),
        erstellt: alt ? alt.erstellt : new Date().toISOString()
      };
      plan.arbeiten = plan.arbeiten.filter(function (a) { return a.id !== eintrag.id; });
      plan.arbeiten.push(eintrag);
      window.Plan.speichern(plan);
      location.hash = "#/arbeit/" + eintrag.id;
    });
  }

  /* ----- Seite einer Klassenarbeit ----- */

  function seiteArbeit(id) {
    var a = findArbeit(id);
    if (!a) return seiteNichtGefunden();
    var f = fach(a.fach);
    var heute = new Date();
    var tage = window.Plan.tageBis(a.datum, heute);
    var fortschritt = ladeFortschritt();
    var v = window.Plan.tagesVorschlag(a, window.TESTS, fortschritt, heute);
    var b = window.Plan.bereitschaft(a, window.TESTS, fortschritt);
    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '/klassenarbeit">' + esc(f.name) + "</a> › " + esc(a.titel) + "</nav>" +
      '<section class="card arbeit-kopf" style="--fach:' + f.farbe + '">' +
      '<span class="countdown gross"><strong>' + (tage <= 0 ? (tage === 0 ? "Heute" : "✓") : tage) + "</strong><small>" +
      (tage > 0 ? (tage === 1 ? "Tag" : "Tage") : "") + "</small></span>" +
      "<div><h1>" + f.icon + " " + esc(a.titel) + "</h1><p>" + esc(datumLang(a.datum)) + " · " + window.Plan.countdownText(tage) + "</p>" +
      (b ? '<div class="mini-balken breit"><span style="width:' + b.prozent + '%"></span></div><small>' + b.gut + " von " + b.gesamt +
        (b.gesamt === 1 ? " Test" : " Tests") + " mit mindestens 80 % geschafft</small>" : "") +
      "</div></section>";
    if (tage < 0) html += '<p class="hinweis">Diese Arbeit ist vorbei. Viel Glück gehabt? Du kannst sie unten löschen.</p>';

    html += '<h2 class="abschnitt">Heute dran</h2>';
    if (v) {
      html += (v.erledigt ? '<p class="ok">✓ Heute schon geübt. Stark! Wenn du magst, mach unten noch einen Test.</p>' : "") +
        '<ul class="test-liste">' + testKarte(v.test, fortschritt[v.test.id], true) + "</ul>";
    } else {
      html += '<p class="leer">Zu diesen Themen gibt es noch keine Tests. Schick ein Foto der Checkliste oder der Buchseiten, dann kommen Tests dazu.</p>';
    }
    html += fachFehlerBanner(f);

    html += '<h2 class="abschnitt">Themen der Arbeit</h2><div class="kapitel-liste">';
    a.kapitel.forEach(function (kid) {
      var k = findKapitel(kid);
      if (!k) return;
      var tests = testsVonKapitel(kid);
      var bps = bauplaeneVon(kid);
      html += '<section class="card kapitel kapitel-offen"><div class="kapitel-kopf"><span class="kap-nr">' + esc(k.nr) + '</span><span class="kap-titel"><strong>' +
        esc(k.titel) + "</strong><small>ab S. " + k.seite + "</small></span></div>" +
        '<div class="kapitel-inhalt">' +
        (tests.length || bps.length
          ? '<ul class="test-liste">' + tests.map(function (t) { return testKarte(t, fortschritt[t.id]); }).join("") + bps.map(bauplanKarte).join("") + "</ul>"
          : '<p class="leer klein">Dazu gibt es noch keinen Test. Schick mir ein Foto der Buchseiten (ab S. ' + k.seite + "), dann kommt einer dazu.</p>") +
        "</div></section>";
    });
    html += "</div>";
    if (a.text) {
      html += '<details class="card erkannt"><summary>Erkannter Text der Checkliste</summary><pre>' + esc(a.text) + "</pre></details>";
    }
    html += '<div class="actions"><a class="btn btn-ghost" href="#/arbeit/' + esc(a.id) + '/bearbeiten">Themen oder Datum ändern</a>' +
      '<button type="button" class="btn btn-ghost btn-gefahr" data-loeschen="' + esc(a.id) + '">Arbeit löschen</button></div>';
    return html;
  }

  /* ----- Bauplan (Deutsch-Schreibaufgaben) ----- */

  function bauplanStatus(bp, hak) {
    if (hak.length === bp.checkliste.length) return "🎉 Alles abgehakt! Dein Text ist gut vorbereitet.";
    return hak.length + " von " + bp.checkliste.length + " Punkten abgehakt.";
  }

  function seiteBauplan(id) {
    var bp = findBauplan(id);
    if (!bp) return seiteNichtGefunden();
    var f = fach(bp.fach);
    var kap = bp.kapitel ? findKapitel(bp.kapitel) : null;
    var hak = window.Plan.laden().bauplaene[id] || [];
    var html = '<nav class="crumbs"><a href="#/">Fächer</a> › <a href="#/fach/' + f.id + '/hausaufgabe">' + esc(f.name) + "</a> › Bauplan</nav>" +
      '<h1>✍️ ' + esc(bp.titel) + "</h1><p>" + quelleBadge(bp.quelle, bp.quellenangabe) +
      (kap ? ' <span class="badge badge-kapitel">Kap. ' + esc(kap.nr) + ": " + esc(kap.titel) + "</span>" : "") + "</p>" +
      '<p class="unterzeile">🎯 ' + esc(bp.ziel) + "</p>" +
      bauplanExtrasOben(bp) +
      '<h2 class="abschnitt">So baust du den Text auf</h2><ol class="bauplan-schritte">' +
      bp.schritte.map(function (s) { return '<li class="card"><strong>' + esc(s.titel) + "</strong><p>" + s.text + "</p></li>"; }).join("") +
      "</ol>" +
      bauplanExtrasUnten(bp) +
      '<h2 class="abschnitt">Checkliste: Hast du an alles gedacht?</h2>' +
      '<p class="klein">Lies deinen Text durch und hak ab, was schon passt. Die App bewertet deinen Text nicht.</p>' +
      '<div class="card checkliste">' +
      bp.checkliste.map(function (c, i) {
        return '<label class="check"><input type="checkbox" data-bp="' + esc(id) + '" value="' + i + '"' + (hak.indexOf(i) !== -1 ? " checked" : "") + "><span>" + esc(c) + "</span></label>";
      }).join("") + "</div>" +
      '<p id="bp-status" class="bp-status">' + bauplanStatus(bp, hak) + "</p>" +
      (bp.muster ? '<details class="card muster"><summary>👀 Mustertext ansehen <small>(erst selbst schreiben!)</small></summary>' +
        '<div class="muster-text"' + (bp.sprache ? ' lang="' + bp.sprache + '"' : "") + ">" + bp.muster + "</div>" +
        (bp.musterHinweis ? '<p class="klein">' + bp.musterHinweis + "</p>" : "") + "</details>" : "") +
      '<div class="actions"><button type="button" class="btn btn-ghost" data-bp-reset="' + esc(id) + '">Häkchen zurücksetzen</button>' +
      '<a class="btn btn-ghost" href="#/fach/' + f.id + '/klassenarbeit">Zurück zum Fach</a></div>';
    return html;
  }

  /* Zusätze für Mediation und Creative Writing (Englisch): Aufgabe, Material, Übung, Ideen, Hilfen, Schreibfeld */
  var TEXTE_KEY = "lern-texte-v1";
  function ladeTexte() { try { return JSON.parse(localStorage.getItem(TEXTE_KEY)) || {}; } catch (e) { return {}; } }
  function speichereText(id, text) {
    var t = ladeTexte();
    if (text.trim()) t[id] = text; else delete t[id];
    try { localStorage.setItem(TEXTE_KEY, JSON.stringify(t)); } catch (e) { /* privat-Modus */ }
  }
  function woerterZaehlen(text) { var m = String(text).trim().match(/\S+/g); return m ? m.length : 0; }

  function bauplanExtrasOben(bp) {
    var lang = bp.sprache ? ' lang="' + bp.sprache + '"' : "";
    var html = "";
    if (bp.aufgabe) html += '<section class="card bp-aufgabe"><h2>' + esc(bp.aufgabeTitel || "Your task") + '</h2><div' + lang + ">" + bp.aufgabe + "</div></section>";
    if (bp.material) {
      html += '<section class="card bp-material"><h2>📄 ' + esc(bp.material.titel || "Material") + "</h2>" +
        '<div lang="' + (bp.material.sprache || "de") + '">' + bp.material.text + "</div></section>";
    }
    if (bp.uebung) {
      var t = findTest(bp.uebung);
      if (t) {
        var p = ladeFortschritt()[t.id];
        html += '<a class="card aktion-karte" href="#/test/' + esc(t.id) + '"><span class="abz-icon" aria-hidden="true">🎯</span>' +
          "<span><strong>Schritt 1: " + esc(t.titel) + "</strong><small>" + esc(t.beschreibung || "") +
          (p ? " · Bestes Ergebnis: " + p.best + " %" : "") + "</small></span></a>";
      }
    }
    return html;
  }

  function bauplanExtrasUnten(bp) {
    var lang = bp.sprache ? ' lang="' + bp.sprache + '"' : "";
    var html = "";
    if (bp.ideen && bp.ideen.length) {
      html += '<h2 class="abschnitt">Need ideas? Ask yourself …</h2><div class="card"><ul class="bp-ideen"' + lang + ">" +
        bp.ideen.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul></div>";
    }
    (bp.hilfen || []).forEach(function (h) {
      html += '<details class="card bp-hilfe"><summary>' + esc(h.titel) + "</summary><ul" + lang + ">" +
        h.punkte.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></details>";
    });
    if (bp.schreiben) {
      var text = ladeTexte()[bp.id] || "";
      var ziel = bp.schreiben.woerter;
      html += '<h2 class="abschnitt">✏️ Dein Text</h2>' +
        '<div class="card schreibfeld"><textarea id="bp-text" data-bp-text="' + esc(bp.id) + '" rows="12"' + lang +
        ' spellcheck="false" placeholder="' + esc(bp.schreiben.platzhalter || "Schreib hier …") + '">' + esc(text) + "</textarea>" +
        '<p class="klein"><span id="bp-woerter">' + woerterZaehlen(text) + "</span> Wörter" + (ziel ? " · Ziel: etwa " + ziel : "") +
        ". Wird nur auf diesem Gerät gespeichert. Die Rechtschreibprüfung ist aus, damit du selbst aufpasst.</p></div>";
    }
    return html;
  }

  var textTimer = null;
  app.addEventListener("input", function (ev) {
    var ta = ev.target;
    if (!ta || !ta.hasAttribute || !ta.hasAttribute("data-bp-text")) return;
    var z = document.getElementById("bp-woerter");
    if (z) z.textContent = woerterZaehlen(ta.value);
    clearTimeout(textTimer);
    textTimer = setTimeout(function () { speichereText(ta.getAttribute("data-bp-text"), ta.value); }, 400);
  });

  /* ----- Weitermachen, wo ich war ----- */

  function beschreibeOrt(hash, stand) {
    var teile = String(hash).replace(/^#\/?/, "").split("/").map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    var t, f;
    function frageInfo() {
      if (!stand || !stand.fragen) return "";
      return stand.pos >= stand.fragen.length ? " · Ergebnis ansehen" : " · weiter bei Frage " + (stand.pos + 1) + " von " + stand.fragen.length;
    }
    switch (teile[0]) {
      case "test": t = findTest(teile[1]); return t ? "Test „" + esc(t.titel) + "“" + frageInfo() : null;
      case "regeln": t = findTest(teile[1]); return t ? "Regeln: " + esc(t.titel) : null;
      case "spick": t = findTest(teile[1]); return t ? "Spickzettel: " + esc(t.titel) : null;
      case "bauplan": t = findBauplan(teile[1]); return t ? "Bauplan: " + esc(t.titel) : null;
      case "fach":
        f = fach(teile[1]);
        return f ? f.icon + " " + esc(f.name) + (teile[2] === "klassenarbeit" ? " · Klassenarbeit vorbereiten" : teile[2] === "hausaufgabe" ? " · Hausaufgabe" : "") : null;
      case "arbeit":
        if (teile[1] === "neu") { f = fach(teile[2]); return f ? "Neue Klassenarbeit in " + esc(f.name) : null; }
        t = findArbeit(teile[1]); return t ? "Klassenarbeit: " + esc(t.titel) : null;
      case "fehler": return teile[1] === "ueben" ? "Meine Fehler üben" + frageInfo() : "Meine Fehler";
      default: return null;
    }
  }

  function weiterKarte() {
    var ort = window.Plan.ladeOrt();
    if (!ort) return "";
    var info = beschreibeOrt(ort.hash, ort.quiz);
    if (!info) return "";
    return '<a class="card weiter-karte" href="' + esc(ort.hash) + '"><span class="abz-icon" aria-hidden="true">▶️</span>' +
      "<span><strong>Weitermachen</strong><small>" + info + "</small></span></a>";
  }

  function quizStand(versatz) {
    return {
      fragen: quiz.fragen.map(function (x) { return { t: x.test.id, i: x.idx }; }),
      pos: quiz.pos + versatz,
      richtig: quiz.richtig,
      falsch: quiz.falsch.map(function (x) { return { t: x.test.id, i: x.idx }; }),
      fehlerRunde: !!quiz.fehlerRunde,
      meineFehlerRunde: !!quiz.meineFehlerRunde,
      wiederholung: !!quiz.wiederholung,
      ausgebuegelt: quiz.ausgebuegelt || 0,
      fach: quiz.fach || null,
      testId: quiz.test ? quiz.test.id : null
    };
  }

  function merkeQuiz(versatz) {
    if (quiz && quiz.hash) window.Plan.setzeQuizStand(quiz.hash, quizStand(versatz), Date.now());
  }

  function stelleQuizHer(stand) {
    if (!stand || !Array.isArray(stand.fragen) || !stand.fragen.length) return false;
    function item(x) {
      var t = findTest(x.t);
      return t && t.fragen[x.i] ? { test: t, idx: x.i } : null;
    }
    var fragen = stand.fragen.map(item);
    var falsch = (stand.falsch || []).map(item);
    if (fragen.some(function (x) { return !x; }) || falsch.some(function (x) { return !x; })) return false;
    var test = stand.testId ? findTest(stand.testId) : null;
    if (!stand.meineFehlerRunde && !test) return false;
    if (typeof stand.pos !== "number" || stand.pos < 0 || stand.pos > fragen.length) return false;
    quiz = {
      test: test, fach: stand.fach, fragen: fragen, pos: stand.pos, richtig: stand.richtig || 0, falsch: falsch,
      fehlerRunde: stand.fehlerRunde, meineFehlerRunde: stand.meineFehlerRunde, wiederholung: stand.wiederholung,
      ausgebuegelt: stand.ausgebuegelt || 0, beantwortet: false, optionen: null,
      hash: location.hash, fortgesetzt: stand.pos > 0
    };
    if (quiz.pos >= quiz.fragen.length) zeigeErgebnis();
    else zeigeFrage();
    return true;
  }

  function vonVorn() {
    var q = quiz;
    window.Plan.setzeQuizStand(q.hash, null);
    if (q.meineFehlerRunde) starteFehlerQuiz(q.fach);
    else starteQuiz(q.test.id);
  }

  // 🔊 in der Wortliste
  app.addEventListener("click", function (ev) {
    var pb = ev.target.closest ? ev.target.closest("[data-papa-senden],[data-papa-kopieren]") : null;
    if (pb) { if (pb.hasAttribute("data-papa-senden")) papaSenden(); else papaKopieren(); return; }
    var b = ev.target.closest ? ev.target.closest("[data-sprich]") : null;
    if (b) sprich(b.getAttribute("data-sprich"), b.getAttribute("data-sprache") || "fr");
  });

  // Klicks und Häkchen auf den neuen Seiten
  app.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-aktuell],[data-loeschen],[data-bp-reset]") : null;
    if (!el) return;
    var plan = window.Plan.laden();
    if (el.hasAttribute("data-aktuell")) {
      var k = findKapitel(el.getAttribute("data-aktuell"));
      if (!k) return;
      plan.aktuell[k.fach] = k.id;
      window.Plan.speichern(plan);
      route();
      var ziel = document.getElementById("kap-" + k.id);
      if (ziel) ziel.scrollIntoView({ block: "start" });
    } else if (el.hasAttribute("data-loeschen")) {
      if (el.getAttribute("data-sicher") !== "1") {
        el.setAttribute("data-sicher", "1");
        el.textContent = "Wirklich löschen? Nochmal tippen";
        return;
      }
      var id = el.getAttribute("data-loeschen");
      var a = findArbeit(id);
      plan.arbeiten = plan.arbeiten.filter(function (x) { return x.id !== id; });
      window.Plan.speichern(plan);
      location.hash = a ? "#/fach/" + a.fach + "/klassenarbeit" : "#/";
    } else if (el.hasAttribute("data-bp-reset")) {
      delete plan.bauplaene[el.getAttribute("data-bp-reset")];
      window.Plan.speichern(plan);
      route();
    }
  });

  app.addEventListener("change", function (ev) {
    var cb = ev.target;
    if (!cb || !cb.hasAttribute || !cb.hasAttribute("data-bp")) return;
    var id = cb.getAttribute("data-bp");
    var bp = findBauplan(id);
    var plan = window.Plan.laden();
    var hak = Array.prototype.filter.call(document.querySelectorAll('input[data-bp="' + id + '"]'), function (c) { return c.checked; })
      .map(function (c) { return parseInt(c.value, 10); });
    plan.bauplaene[id] = hak;
    window.Plan.speichern(plan);
    var st = document.getElementById("bp-status");
    if (st && bp) st.textContent = bauplanStatus(bp, hak);
    if (bp && hak.length === bp.checkliste.length) window.Effekte.konfetti(60);
  });

  /* ---------- Router ---------- */

  function route() {
    var hash = location.hash.replace(/^#\/?/, "");
    var teile = hash.split("/").map(decodeURIComponent);
    quiz = null;
    if (kannSprechen) window.speechSynthesis.cancel();
    Array.prototype.forEach.call(document.querySelectorAll(".konfetti"), function (k) { k.remove(); });

    if (!hash) app.innerHTML = seiteStart();
    else if (teile[0] === "fach") app.innerHTML = seiteFach(teile[1], teile[2]);
    else if (teile[0] === "regeln") app.innerHTML = seiteRegeln(teile[1]);
    else if (teile[0] === "spick") app.innerHTML = seiteSpick(teile[1]);
    else if (teile[0] === "test") { if (!stelleQuizHer(window.Plan.ladeQuizStand(location.hash))) starteQuiz(teile[1]); }
    else if (teile[0] === "erfolge") app.innerHTML = seiteErfolge();
    else if (teile[0] === "fehler" && teile[1] === "ueben") { if (!stelleQuizHer(window.Plan.ladeQuizStand(location.hash))) starteFehlerQuiz(teile[2]); }
    else if (teile[0] === "arbeit" && teile[1] === "neu") { app.innerHTML = seiteArbeitNeu(teile[2], null); verbindeArbeitNeu(teile[2], null); }
    else if (teile[0] === "arbeit" && teile[2] === "bearbeiten") {
      var alt = findArbeit(teile[1]);
      if (alt) { app.innerHTML = seiteArbeitNeu(alt.fach, alt); verbindeArbeitNeu(alt.fach, alt); }
      else app.innerHTML = seiteNichtGefunden();
    }
    else if (teile[0] === "arbeit") app.innerHTML = seiteArbeit(teile[1]);
    else if (teile[0] === "bauplan") app.innerHTML = seiteBauplan(teile[1]);
    else if (teile[0] === "fehler") app.innerHTML = seiteFehler();
    else if (teile[0] === "eltern") app.innerHTML = seiteEltern();
    else if (teile[0] === "papa") seitePapa(teile[1]);
    else if (teile[0] === "einstellungen") { app.innerHTML = seiteEinstellungen(); verbindeEinstellungen(); }
    else app.innerHTML = seiteNichtGefunden();

    if (teile[0] !== "papa") window.Plan.merkeOrt(location.hash, Date.now());
    bereitePapaLinkVor();
    if (!document.getElementById("eingabe")) app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  wendeEinstellungenAn();
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", wendeEinstellungenAn);
  }
  // Beim Öffnen dorthin, wo Yahya zuletzt war (höchstens 7 Tage her)
  if (!location.hash || location.hash === "#/" || location.hash === "#") {
    var sprung = window.Plan.sprungZiel(window.Plan.ladeOrt(), Date.now());
    if (sprung) history.replaceState(null, "", sprung);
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
