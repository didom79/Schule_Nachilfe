/*
 * Fächer und Test-Sammlung.
 * Neue Tests kommen in content/<fach>.js und werden mit addTest({...}) angemeldet.
 * Aufbau eines Tests: siehe README.md ("Einen neuen Test anlegen").
 */
window.FAECHER = [
  { id: "mathe",       name: "Mathematik",  icon: "📐", farbe: "#2b59c3" },
  { id: "franzoesisch", name: "Französisch", icon: "🇫🇷", farbe: "#c3332b" },
  { id: "deutsch",     name: "Deutsch",     icon: "📖", farbe: "#8a5a00" },
  { id: "englisch",    name: "Englisch",    icon: "🇬🇧", farbe: "#1f7a4d" },
  { id: "biologie",    name: "Biologie",    icon: "🌱", farbe: "#3d8b2f" },
  { id: "chemie",      name: "Chemie",      icon: "⚗️", farbe: "#7b3fa0" }
];

window.TESTS = [];

window.addTest = function (test) {
  if (!test || !test.id || !test.fach) {
    console.warn("Test ohne id oder fach wird ignoriert:", test);
    return;
  }
  if (window.TESTS.some(function (t) { return t.id === test.id; })) {
    console.warn("Test-ID doppelt:", test.id);
    return;
  }
  window.TESTS.push(test);
};
