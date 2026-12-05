(function () {
  var story = document.getElementById("story");
  if (!story) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = story.querySelectorAll(".reveal");
  var header = document.querySelector(".site-header");
  var stages = story.querySelectorAll(".stage");
  var currentStage = story.querySelector(".stage");
  var helloText = story.querySelector("[data-hello-text]");
  var hellosZhFirst = [
    "你好",
    "Hello",
    "こんにちは",
    "Bonjour",
    "Hallo",
    "Ciao",
    "Olá",
    "Hej",
    "안녕하세요",
    "สวัสดี",
    "Xin chào",
    "שלום",
    "مرحبا",
  ];
  var hellosEnFirst = [
    "Hello",
    "你好",
    "こんにちは",
    "Bonjour",
    "Hallo",
    "Ciao",
    "Olá",
    "Hej",
    "안녕하세요",
    "สวัสดี",
    "Xin chào",
    "שלום",
    "مرحبا",
  ];
  var hellos = hellosZhFirst;
  var helloIndex = 0;
  var helloTimer = null;

  function currentLang() {
    return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

  function resetHellos() {
    hellos = currentLang() === "en" ? hellosEnFirst : hellosZhFirst;
    helloIndex = 0;
    if (helloText) helloText.textContent = hellos[0];
  }

  function setInView(el, isInView) {
    if (isInView) el.classList.add("is-inview");
    else if (!reduceMotion) el.classList.remove("is-inview");
  }

  function appearanceTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncHeaderTheme() {
    if (!header) return;
    var appearance = appearanceTheme();
    var onDarkStage = currentStage && currentStage.classList.contains("stage-tone-dark");
    var headerTheme = appearance === "dark" || onDarkStage ? "dark" : "light";
    header.setAttribute("data-theme", headerTheme);
    document.body.setAttribute("data-stage-theme", headerTheme);
  }

  if (reduceMotion) {
    reveals.forEach(function (el) {
      el.classList.add("is-inview");
    });
  } else if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          setInView(entry.target, entry.isIntersecting && entry.intersectionRatio > 0.28);
        });
      },
      { root: story, threshold: [0.28, 0.55] }
    );
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-inview");
    });
  }

  if (header && "IntersectionObserver" in window) {
    var themeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          currentStage = entry.target;
          syncHeaderTheme();
        });
      },
      { root: story, threshold: 0.55 }
    );
    stages.forEach(function (stage) {
      themeObserver.observe(stage);
    });
  }

  document.addEventListener("itjun:themechange", syncHeaderTheme);
  syncHeaderTheme();

  function showNextHello() {
    if (!helloText) return;
    helloIndex = (helloIndex + 1) % hellos.length;
    var next = hellos[helloIndex];

    if (reduceMotion) {
      helloText.textContent = next;
      return;
    }

    helloText.classList.add("is-leaving");
    window.setTimeout(function () {
      helloText.textContent = next;
      helloText.classList.remove("is-leaving");
      helloText.classList.add("is-entering");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          helloText.classList.remove("is-entering");
        });
      });
    }, 380);
  }

  if (helloText) {
    resetHellos();
    helloTimer = window.setInterval(showNextHello, reduceMotion ? 4000 : 2800);
    document.addEventListener("itjun:langchange", function () {
      resetHellos();
    });
  }

  if (header) {
    story.addEventListener(
      "scroll",
      function () {
        header.classList.toggle("is-scrolled", story.scrollTop > 12);
      },
      { passive: true }
    );
  }

  function scrollToId(id) {
    if (!id || /[^\w\-:]/.test(id)) return false;
    var target = story.querySelector("#" + id);
    if (!target || !story.contains(target)) return false;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    return true;
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href === "#") return;
    var id = href.slice(1);
    if (scrollToId(id)) {
      event.preventDefault();
      if (history.replaceState) history.replaceState(null, "", href);
    }
  });

  if (location.hash) {
    requestAnimationFrame(function () {
      scrollToId(location.hash.slice(1));
    });
  }
})();
