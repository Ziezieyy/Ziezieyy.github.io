(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;

  var toggle = header.querySelector(".nav-toggle");
  var nav = header.querySelector("nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    header.classList.toggle("is-nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    var isOpen = header.classList.contains("is-nav-open");
    setOpen(!isOpen);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("click", function (event) {
    if (header.classList.contains("is-nav-open") && !header.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("is-nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  var wordmark = header.querySelector(".wordmark");
  var pageLabel = header.querySelector(".mobile-page-label");
  var targetLabel = document.querySelector(
    "main .section-label, main #page-title, main .bio-heading .eyebrow"
  );

  if (wordmark && !wordmark.dataset.fullText) {
    wordmark.dataset.fullText = wordmark.textContent.trim();
  }

  if (wordmark && pageLabel && !wordmark.querySelector(".wordmark-text")) {
    var textSpan = document.createElement("span");
    textSpan.className = "wordmark-text";
    textSpan.textContent = wordmark.dataset.fullText || "zakwan norman";

    var iconImg = document.createElement("img");
    iconImg.className = "wordmark-icon";
    iconImg.src = "asset/images/favicon_io/apple-touch-icon.png";
    iconImg.alt = "";
    iconImg.setAttribute("aria-hidden", "true");

    wordmark.textContent = "";
    wordmark.appendChild(textSpan);
    wordmark.appendChild(iconImg);
  }

  function syncHeaderLabel() {
    header.classList.toggle("is-scrolled", window.scrollY > 6);

    var scrolledPast = false;
    if (targetLabel) {
      var headerBottom = header.getBoundingClientRect().bottom;
      var targetBottom = targetLabel.getBoundingClientRect().bottom;
      scrolledPast = targetBottom <= headerBottom;
    } else {
      scrolledPast = window.scrollY > 120;
    }

    header.classList.toggle("is-scrolled-past", scrolledPast);

    if (wordmark && pageLabel) {
      var isMobile = window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
      wordmark.classList.toggle("is-collapsed-icon", Boolean(scrolledPast && isMobile));
    }
  }

  window.addEventListener("scroll", syncHeaderLabel, { passive: true });
  window.addEventListener("resize", syncHeaderLabel, { passive: true });
  syncHeaderLabel();

  if (!document.querySelector(".back-to-top")) {
    var topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 19V5" />' +
      '<path d="M5 12l7-7 7 7" />' +
      "</svg>";
    document.body.appendChild(topBtn);

    function syncTopBtn() {
      topBtn.classList.toggle("is-visible", window.scrollY > 180);
    }

    window.addEventListener("scroll", syncTopBtn, { passive: true });
    syncTopBtn();

    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var skipPageTransition = Boolean(
    document.querySelector("main .bio, main .work-page, main .contribution-page")
  );
  var mainEl = document.querySelector("main");
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!skipPageTransition && mainEl && !reducedMotion) {
    window.addEventListener("pageshow", function () {
      mainEl.classList.remove("is-page-leaving");
    });

    header.querySelectorAll("a[href]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          link.target === "_blank"
        ) {
          return;
        }

        var href = link.getAttribute("href");
        if (!href || href.charAt(0) === "#" || link.getAttribute("aria-current") === "page") {
          return;
        }

        event.preventDefault();
        mainEl.classList.add("is-page-leaving");
        window.setTimeout(function () {
          window.location.href = href;
        }, 170);
      });
    });
  }
})();
