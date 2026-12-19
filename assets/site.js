(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const siteNav = document.getElementById("site-nav");

  const setMenu = (open) => {
    if (!header || !menuToggle) return;
    header.classList.toggle("is-menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  };

  if (header && menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      setMenu(!header.classList.contains("is-menu-open"));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("is-menu-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("pointerdown", (event) => {
      if (header.classList.contains("is-menu-open") && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    const desktop = window.matchMedia("(min-width: 921px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setMenu(false);
    };
    if (desktop.addEventListener) desktop.addEventListener("change", closeOnDesktop);
    else desktop.addListener(closeOnDesktop);
  }

  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const navTargets = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.length > 1 ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  let scrollTicking = false;
  const updateOnScroll = () => {
    scrollTicking = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);

    if (!navTargets.length) return;
    const readingLine = window.innerHeight * 0.38;
    let currentId = "";
    navTargets.forEach((target) => {
      const rect = target.getBoundingClientRect();
      if (rect.top <= readingLine && rect.bottom > readingLine) currentId = target.id;
    });

    navLinks.forEach((link) => {
      if (currentId && link.getAttribute("href") === `#${currentId}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  };

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateOnScroll();

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const copyButton = document.querySelector("[data-copy]") || document.querySelector("[data-copy-value]");
  const copyStatus = document.querySelector("[data-copy-status]");

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fall back for browsers that expose the API but deny permission.
      }
    }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_) {
      copied = false;
    }
    field.remove();
    return copied;
  };

  if (copyButton) {
    const copyLabel = copyButton.querySelector("[data-copy-label]");
    const originalLabel = copyLabel ? copyLabel.textContent : "";
    let resetTimer;

    copyButton.addEventListener("click", async () => {
      const value = copyButton.getAttribute("data-copy-value") || "";
      const copied = value ? await copyText(value) : false;

      window.clearTimeout(resetTimer);
      copyButton.classList.toggle("is-copied", copied);
      if (copyLabel) copyLabel.textContent = copied ? "已复制群号" : "请手动复制群号";
      if (copyStatus) copyStatus.textContent = copied ? `招新群号 ${value} 已复制` : "复制失败，请手动选择并复制群号";

      resetTimer = window.setTimeout(() => {
        copyButton.classList.remove("is-copied");
        if (copyLabel) copyLabel.textContent = originalLabel;
        if (copyStatus) copyStatus.textContent = "";
      }, 2600);
    });
  }

  console.log("VGD · 长安大学 RoboMaster 机甲大师战队");
})();
