/* ============================================================
   MAROUANE BENAISSA — PORTFOLIO INTERACTIONS
   Vanilla JS, no dependencies.
   ============================================================ */
(function () {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Marrakech local clock ---------- */
  const timeEl = $("#localTime");
  if (timeEl) {
    const updateClock = () => {
      try {
        timeEl.textContent = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Casablanca",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
      } catch (error) {
        timeEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      }
    };
    updateClock();
    window.setInterval(updateClock, 30000);
  }

  /* ---------- Header state + scroll progress ---------- */
  const header = $("#siteHeader");
  const scrollBar = $("#scrollBar");
  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 24);
    if (scrollBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(scrollTop / max, 1) : 0;
      scrollBar.style.transform = `scaleX(${progress})`;
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- Mobile navigation ---------- */
  const menuToggle = $("#menuToggle");
  const nav = $("#primaryNav");

  const setMenu = (open) => {
    if (!nav || !menuToggle || !header) return;
    nav.classList.toggle("is-open", open);
    header.classList.toggle("is-menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("no-scroll", open);
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
    $$(".nav a", nav).forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && nav.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$("[data-reveal]");
  const staggerHeroLines = () => {
    $$(".hero__line").forEach((line, index) => line.style.setProperty("--reveal-delay", `${120 + index * 110}ms`));
  };

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    staggerHeroLines();
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Animated hero counters ---------- */
  const counters = $$("[data-count]");
  const runCounter = (el) => {
    const target = Number.parseInt(el.dataset.count, 10) || 0;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (counters.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counters.forEach((el) => (el.textContent = el.dataset.count));
    } else {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            runCounter(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  /* ---------- Active nav link ---------- */
  const navLinks = $$(".nav__link");
  const sections = ["work", "about", "services", "journey", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- Project filters ---------- */
  const filterButtons = $$(".filter");
  const projects = $$("#workGrid .project");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      const filter = button.dataset.filter || "all";
      projects.forEach((project) => {
        const show = filter === "all" || project.dataset.category === filter;
        project.classList.toggle("is-hidden", !show);
        if (show && typeof project.animate === "function" && !prefersReducedMotion) {
          project.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        }
      });
      onScroll();
    });
  });

  /* ---------- Case study dialogs ---------- */
  const dialogs = $$(".case-dialog");
  const cursor = $(".cursor");

  const closeDialog = (dialog) => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("no-scroll");
    if (cursor) cursor.classList.remove("is-active", "is-link");
  };

  $$(".project__open").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(`case-${button.dataset.project}`);
      if (!dialog) return;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      document.body.classList.add("no-scroll");
      if (cursor) cursor.classList.remove("is-active", "is-link");
    });
  });

  dialogs.forEach((dialog) => {
    const closeButton = $("[data-close-dialog]", dialog);
    if (closeButton) closeButton.addEventListener("click", () => closeDialog(dialog));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => document.body.classList.remove("no-scroll"));
    dialog.addEventListener("cancel", () => document.body.classList.remove("no-scroll"));
  });

  /* ---------- Toast helper ---------- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  };

  /* ---------- Copy email ---------- */
  const copyButton = $("#copyEmail");
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    helper.remove();
    return ok;
  };

  if (copyButton) {
    const copyIcon = $(".email-copy__icon", copyButton);
    let copyTimer;
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email || "";
      let copied = false;
      try {
        copied = await copyText(email);
      } catch (error) {
        copied = false;
      }
      if (copied) {
        copyButton.classList.add("is-copied");
        if (copyIcon) copyIcon.textContent = "✓";
        showToast("Email copied — talk soon!");
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyButton.classList.remove("is-copied");
          if (copyIcon) copyIcon.textContent = "⧉";
        }, 2200);
      } else {
        window.location.href = `mailto:${email}`;
        showToast("Opening your email app…");
      }
    });
  }

  /* ---------- Contact form validation (front-end demo) ---------- */
  const form = $("#contactForm");
  const formStatus = $("#formStatus");

  if (form) {
    const fields = {
      name: {
        el: $("#name"),
        error: $("#nameError"),
        validate: (value) => (value.trim().length >= 2 ? "" : "Please tell me your name.")
      },
      email: {
        el: $("#email"),
        error: $("#emailError"),
        validate: (value) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? "" : "Please enter a valid email address."
      },
      message: {
        el: $("#message"),
        error: $("#messageError"),
        validate: (value) =>
          value.trim().length >= 10 ? "" : "Give me a little more to go on (at least 10 characters)."
      }
    };

    const setFieldError = (key, message) => {
      const field = fields[key];
      if (!field || !field.el) return;
      if (field.error) field.error.textContent = message;
      field.el.setAttribute("aria-invalid", message ? "true" : "false");
      if (field.el.closest(".field")) field.el.closest(".field").classList.toggle("has-error", Boolean(message));
    };

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field.el) return;
      field.el.addEventListener("input", () => {
        if (field.el.closest(".field").classList.contains("has-error")) {
          setFieldError(key, field.validate(field.el.value));
        }
      });
      field.el.addEventListener("blur", () => {
        if (field.el.value.trim() !== "") setFieldError(key, field.validate(field.el.value));
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      Object.keys(fields).forEach((key) => {
        const field = fields[key];
        if (!field.el) return;
        const message = field.validate(field.el.value);
        setFieldError(key, message);
        if (message && !firstInvalid) firstInvalid = field.el;
      });

      if (firstInvalid) {
        if (formStatus) {
          formStatus.className = "form-status";
          formStatus.textContent = "";
        }
        firstInvalid.focus();
        return;
      }

      const submitButton = $('button[type="submit"]', form);
      const originalMarkup = submitButton ? submitButton.innerHTML : "";
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.style.opacity = "0.7";
        submitButton.textContent = "Sending…";
      }
      if (formStatus) formStatus.className = "form-status";

      window.setTimeout(() => {
        const firstName = fields.name.el.value.trim().split(/\s+/)[0];
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.style.opacity = "";
          submitButton.innerHTML = originalMarkup;
        }
        form.reset();
        Object.keys(fields).forEach((key) => setFieldError(key, ""));
        if (formStatus) {
          formStatus.className = "form-status is-visible";
          formStatus.textContent = `Thanks, ${firstName}! This demo form isn't connected to an inbox yet — email mrmarouanebenaissa@gmail.com to send it for real.`;
        }
        showToast("Message ready — inbox wiring pending.");
      }, 700);
    });
  }

  /* ---------- Custom cursor (fine pointers only) ---------- */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (cursor && finePointer && !prefersReducedMotion) {
    const label = $(".cursor__label", cursor);
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const renderCursor = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        rafId = requestAnimationFrame(renderCursor);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType && event.pointerType !== "mouse") return;
        targetX = event.clientX;
        targetY = event.clientY;
        cursor.classList.add("is-visible");
        if (!rafId) rafId = requestAnimationFrame(renderCursor);
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      cursor.classList.remove("is-visible", "is-active", "is-link");
    });

    document.addEventListener("pointerover", (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const labelTarget = event.target.closest("[data-cursor]");
      const linkTarget = event.target.closest("a, button, input, select, textarea, label");
      if (labelTarget) {
        const text = labelTarget.dataset.cursor || "View";
        if (label) label.textContent = text;
        cursor.classList.add("is-active");
        cursor.classList.remove("is-link");
      } else if (linkTarget) {
        cursor.classList.add("is-link");
        cursor.classList.remove("is-active");
      } else {
        cursor.classList.remove("is-active", "is-link");
      }
    });
  }

  /* ---------- Back to top ---------- */
  const backToTop = $("#backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
