(function () {
  var STORAGE_KEY = "itjun-theme";

  function stored() {
    var value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "";
  }

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0a1410" : "#fbfdfb");
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      button.setAttribute("aria-label", theme === "dark" ? "切换到浅色外观" : "切换到深色外观");
      button.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  apply(stored() || systemTheme());

  document.addEventListener("DOMContentLoaded", function () {
    apply(stored() || systemTheme());
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      button.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, next);
        apply(next);
      });
    }
  });

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var onSystemChange = function () {
    if (!stored()) apply(systemTheme());
  };
  if (media.addEventListener) media.addEventListener("change", onSystemChange);
  else if (media.addListener) media.addListener(onSystemChange);

  // 其它页面修改外观后，回到本页时同步。
  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) apply(stored() || systemTheme());
  });
})();
