(function () {
  "use strict";

  var SLIDES = [
    { title: "Sofia Loureiro Portfolio" },
    { title: "Hello! I'm Sofia" },
    { title: "About Me" },
    { title: "About Me — Lifestyle" },
    { title: "Specialties" },
    { title: "Education & Skills" },
    { title: "User Personas" },
    { title: "Project #1 — User Personas" },
    { title: "Sales Rooms" },
    { title: "Sales Rooms" },
    { title: "Chrome Extension & Integrations" },
    { title: "Chrome Extension" },
    { title: "Insight Dashboards" },
    { title: "Insights Dashboards" },
    { title: "Full Experience Redesign" },
    { title: "Full Experience Redesign" },
    { title: "Creative Artwork" },
    { title: "Creative Artwork — Gallery" },
    { title: "References" },
    { title: "References — Dylan & Shub" },
    { title: "References — Arden White" },
    { title: "Thank You" },
    { title: "Sofia Loureiro" },
  ];

  var TOTAL = SLIDES.length;
  var slidesRoot = document.getElementById("slides");
  var prevBtns = [
    document.getElementById("prev"),
    document.getElementById("prev-side"),
  ];
  var nextBtns = [
    document.getElementById("next"),
    document.getElementById("next-side"),
  ];
  var slideTitleEl = document.getElementById("slide-title");
  var slideCountEl = document.getElementById("slide-count");
  var menuToggle = document.getElementById("menu-toggle");
  var menuClose = document.getElementById("menu-close");
  var menuPanel = document.getElementById("slide-menu");
  var menuBackdrop = document.getElementById("menu-backdrop");
  var menuList = document.getElementById("slide-menu-list");

  var index = 0;
  var busy = false;
  var menuOpen = false;
  var slideEls = [];
  var thumbBtns = [];
  var lastFocus = null;

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  slideCountEl.textContent = "1 / " + TOTAL;

  SLIDES.forEach(function (meta, i) {
    var num = String(i + 1).padStart(2, "0");
    var src = "slides/slide-" + num + ".png";

    var slide = document.createElement("div");
    slide.className = "slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", meta.title + " — slide " + (i + 1) + " of " + TOTAL);

    var img = document.createElement("img");
    img.src = src;
    img.alt = meta.title;
    img.decoding = "async";
    if (i < 3) img.loading = "eager";
    else img.loading = "lazy";

    slide.appendChild(img);
    slidesRoot.appendChild(slide);
    slideEls.push(slide);

    var thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb-item";
    thumb.setAttribute("data-index", String(i));
    thumb.setAttribute("aria-label", "Go to slide " + (i + 1) + ": " + meta.title);

    var thumbWrap = document.createElement("span");
    thumbWrap.className = "thumb-item__img-wrap";
    var thumbImg = document.createElement("img");
    thumbImg.src = src;
    thumbImg.alt = "";
    thumbImg.setAttribute("aria-hidden", "true");
    thumbImg.loading = "lazy";
    thumbWrap.appendChild(thumbImg);

    var thumbMeta = document.createElement("span");
    thumbMeta.className = "thumb-item__meta";
    var thumbNum = document.createElement("span");
    thumbNum.className = "thumb-item__num";
    thumbNum.textContent = String(i + 1).padStart(2, "0");
    var thumbTitle = document.createElement("span");
    thumbTitle.className = "thumb-item__title";
    thumbTitle.textContent = meta.title;
    thumbMeta.appendChild(thumbNum);
    thumbMeta.appendChild(thumbTitle);

    thumb.appendChild(thumbWrap);
    thumb.appendChild(thumbMeta);
    thumb.addEventListener("click", function () {
      var target = parseInt(this.getAttribute("data-index"), 10);
      var dir = target > index ? 1 : target < index ? -1 : 0;
      if (dir) goTo(target, dir);
      else updateUI();
      closeMenu();
    });

    menuList.appendChild(thumb);
    thumbBtns.push(thumb);
  });

  function updateUI() {
    var meta = SLIDES[index];
    slideTitleEl.textContent = meta.title;
    slideCountEl.textContent = index + 1 + " / " + TOTAL;

    prevBtns.forEach(function (btn) {
      if (!btn) return;
      btn.disabled = index === 0;
      btn.setAttribute("aria-disabled", btn.disabled ? "true" : "false");
    });
    nextBtns.forEach(function (btn) {
      if (!btn) return;
      btn.disabled = index === TOTAL - 1;
      btn.setAttribute("aria-disabled", btn.disabled ? "true" : "false");
    });

    thumbBtns.forEach(function (btn, n) {
      btn.setAttribute("aria-current", n === index ? "true" : "false");
    });

    if (menuOpen && thumbBtns[index]) {
      thumbBtns[index].scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function clearMotionClasses(el) {
    el.classList.remove(
      "enter-from-right",
      "enter-from-left",
      "exit-to-left",
      "exit-to-right"
    );
  }

  function setActive(i) {
    slideEls.forEach(function (el, n) {
      clearMotionClasses(el);
      el.classList.toggle("is-active", n === i);
    });
    updateUI();
  }

  function goTo(nextIndex, direction) {
    if (busy || nextIndex === index || nextIndex < 0 || nextIndex >= TOTAL) return;

    busy = true;
    var current = slideEls[index];
    var next = slideEls[nextIndex];

    clearMotionClasses(current);
    clearMotionClasses(next);

    if (reducedMotion) {
      index = nextIndex;
      setActive(index);
      busy = false;
      return;
    }

    var exitClass = direction > 0 ? "exit-to-left" : "exit-to-right";
    var enterClass = direction > 0 ? "enter-from-right" : "enter-from-left";

    next.classList.add(enterClass);
    void next.offsetWidth;

    requestAnimationFrame(function () {
      current.classList.add(exitClass);
      current.classList.remove("is-active");
      next.classList.add("is-active");

      window.setTimeout(function () {
        clearMotionClasses(current);
        clearMotionClasses(next);
        index = nextIndex;
        updateUI();
        busy = false;
      }, 520);
    });
  }

  function next() {
    goTo(index + 1, 1);
  }

  function prev() {
    goTo(index - 1, -1);
  }

  function openMenu() {
    if (menuOpen) return;
    menuOpen = true;
    lastFocus = document.activeElement;

    menuBackdrop.hidden = false;
    menuPanel.hidden = false;
    requestAnimationFrame(function () {
      menuBackdrop.classList.add("is-open");
      menuPanel.classList.add("is-open");
    });

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close slide index");
    document.body.style.overflow = "hidden";
    menuClose.focus();
    updateUI();
  }

  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;

    menuBackdrop.classList.remove("is-open");
    menuPanel.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open slide index");
    document.body.style.overflow = "";

    window.setTimeout(function () {
      menuBackdrop.hidden = true;
      menuPanel.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, reducedMotion ? 0 : 400);
  }

  function toggleMenu() {
    if (menuOpen) closeMenu();
    else openMenu();
  }

  prevBtns.forEach(function (btn) {
    if (btn) btn.addEventListener("click", prev);
  });
  nextBtns.forEach(function (btn) {
    if (btn) btn.addEventListener("click", next);
  });
  menuToggle.addEventListener("click", toggleMenu);
  menuClose.addEventListener("click", closeMenu);
  menuBackdrop.addEventListener("click", closeMenu);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuOpen) {
      e.preventDefault();
      closeMenu();
      return;
    }

    if (menuOpen) return;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      prev();
    } else if (e.key === " ") {
      e.preventDefault();
      next();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0, -1);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(TOTAL - 1, 1);
    } else if (e.key === "m" || e.key === "M") {
      toggleMenu();
    }
  });

  var touchStartX = 0;
  document.addEventListener(
    "touchstart",
    function (e) {
      if (menuOpen) return;
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    function (e) {
      if (menuOpen) return;
      var dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) < 50) return;
      if (dx < 0) next();
      else prev();
    },
    { passive: true }
  );

  setActive(0);
})();
