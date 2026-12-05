(function () {
  var STORAGE_KEY = "itjun-theme";
  var LABELS = {
    system: {
      zh: "外观：跟随系统，点击切换浅色或深色",
      en: "Appearance: System, click to switch",
    },
    light: {
      zh: "外观：浅色，点击切换深色",
      en: "Appearance: Light, click for dark",
    },
    dark: {
      zh: "外观：深色，点击切换浅色",
      en: "Appearance: Dark, click for light",
    },
  };

  function currentLang() {
    return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getPref() {
    var pref = localStorage.getItem(STORAGE_KEY);
    if (pref === "light" || pref === "dark" || pref === "system") return pref;
    return "system";
  }

  function resolveTheme(pref) {
    return pref === "system" ? systemTheme() : pref;
  }

  function applyTheme(pref) {
    var resolved = resolveTheme(pref);
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-theme-pref", pref);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolved === "dark" ? "#0a1410" : "#ffffff");
    document.dispatchEvent(
      new CustomEvent("itjun:themechange", {
        detail: { pref: pref, theme: resolved },
      })
    );
  }

  function syncButton(button, pref) {
    if (!button) return;
    var resolved = resolveTheme(pref);
    var label = (LABELS[pref] || LABELS[resolved])[currentLang()];
    button.setAttribute("data-theme-pref", pref);
    button.setAttribute("data-theme-resolved", resolved);
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  function setPref(pref) {
    localStorage.setItem(STORAGE_KEY, pref);
    applyTheme(pref);
    syncButton(document.querySelector("[data-theme-toggle]"), pref);
  }

  function cyclePref() {
    var next = resolveTheme(getPref()) === "light" ? "dark" : "light";
    setPref(next);
  }

  applyTheme(getPref());

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector("[data-theme-toggle]");
    syncButton(button, getPref());
    if (button) {
      button.addEventListener("click", function () {
        cyclePref();
      });
    }
  });

  document.addEventListener("itjun:langchange", function () {
    syncButton(document.querySelector("[data-theme-toggle]"), getPref());
  });

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var onChange = function () {
    if (getPref() === "system") {
      applyTheme("system");
      syncButton(document.querySelector("[data-theme-toggle]"), "system");
    }
  };
  if (media.addEventListener) media.addEventListener("change", onChange);
  else if (media.addListener) media.addListener(onChange);

  window.itjunTheme = {
    getPref: getPref,
    resolve: function () {
      return resolveTheme(getPref());
    },
    setPref: setPref,
  };
})();
