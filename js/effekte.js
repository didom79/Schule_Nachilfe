/* Effekte: Konfetti und kurze Töne (Töne nur, wenn in den Einstellungen eingeschaltet). */
(function () {
  "use strict";

  var ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function konfetti(anzahl) {
    if (ruhig) return;
    var farben = ["#ffcc00", "#ff5a5f", "#3ddc97", "#4f8cff", "#b26bff", "#ff9f1c"];
    var box = document.createElement("div");
    box.className = "konfetti";
    box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < (anzahl || 120); i++) {
      var s = document.createElement("span");
      s.style.left = Math.random() * 100 + "vw";
      s.style.background = farben[i % farben.length];
      s.style.setProperty("--dx", (Math.random() * 40 - 20) + "vw");
      s.style.setProperty("--dreh", (Math.random() * 1080 - 540) + "deg");
      s.style.animationDuration = (1.8 + Math.random() * 1.6) + "s";
      s.style.animationDelay = (Math.random() * 0.4) + "s";
      if (i % 3 === 0) s.style.borderRadius = "50%";
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 4200);
  }

  var audio = null;
  function ton(art) {
    var einst = window.Spiel.ladeEinstellungen();
    if (!einst.toene) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var folgen = {
        richtig: [[660, 0], [880, 0.09]],
        falsch: [[300, 0], [220, 0.12]],
        fanfare: [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.38]]
      }[art] || [];
      folgen.forEach(function (n) {
        var osc = audio.createOscillator();
        var gain = audio.createGain();
        var start = audio.currentTime + n[1];
        osc.type = art === "falsch" ? "triangle" : "sine";
        osc.frequency.value = n[0];
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        osc.connect(gain).connect(audio.destination);
        osc.start(start);
        osc.stop(start + 0.25);
      });
    } catch (e) { /* kein Ton möglich */ }
  }

  window.Effekte = { konfetti: konfetti, ton: ton };
})();
