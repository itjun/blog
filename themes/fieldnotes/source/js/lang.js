(function () {
  var STORAGE_KEY = "itjun-lang";
  var LABELS = {
    system: {
      zh: "语言：跟随系统，点击切换",
      en: "Language: System, click to switch",
    },
    zh: {
      zh: "语言：中文，点击切换英文",
      en: "Language: Chinese, click for English",
    },
    en: {
      zh: "语言：英文，点击切换中文",
      en: "Language: English, click for Chinese",
    },
  };

  function systemLang() {
    var lang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return lang.indexOf("zh") === 0 ? "zh" : "en";
  }

  function getPref() {
    var pref = localStorage.getItem(STORAGE_KEY);
    if (pref === "zh" || pref === "en" || pref === "system") return pref;
    return "system";
  }

  function resolveLang(pref) {
    return pref === "system" ? systemLang() : pref;
  }

  function applyLang(pref) {
    var resolved = resolveLang(pref);
    document.documentElement.setAttribute("data-lang", resolved);
    document.documentElement.setAttribute("data-lang-pref", pref);
    document.documentElement.setAttribute("lang", resolved === "zh" ? "zh-CN" : "en");
    document.dispatchEvent(
      new CustomEvent("itjun:langchange", {
        detail: { pref: pref, lang: resolved },
      })
    );
  }

  function syncButton(button, pref) {
    if (!button) return;
    var resolved = resolveLang(pref);
    var label = (LABELS[pref] || LABELS[resolved])[resolved];
    button.setAttribute("data-lang-pref", pref);
    button.setAttribute("data-lang-resolved", resolved);
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  function setPref(pref) {
    localStorage.setItem(STORAGE_KEY, pref);
    applyLang(pref);
    syncButton(document.querySelector("[data-lang-toggle]"), pref);
  }

  function cyclePref() {
    var next = resolveLang(getPref()) === "zh" ? "en" : "zh";
    setPref(next);
  }

  applyLang(getPref());

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector("[data-lang-toggle]");
    syncButton(button, getPref());
    if (button) {
      button.addEventListener("click", function () {
        cyclePref();
      });
    }
  });

  window.itjunLang = {
    getPref: getPref,
    resolve: function () {
      return resolveLang(getPref());
    },
    setPref: setPref,
  };
})();
