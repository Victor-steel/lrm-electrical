(function () {
  const nodes = document.querySelectorAll(".reveal");
  const show = (el) => el.classList.add("is-in");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "80px 0px" });
    nodes.forEach((n) => io.observe(n));
    setTimeout(() => {
      nodes.forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) show(n);
      });
    }, 800);
  } else {
    nodes.forEach(show);
  }

  const toggle = document.querySelector(".nav__toggle");
  const panel = document.getElementById("nav-panel");
  if (toggle && panel) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    };
    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  const needField = document.getElementById("q-need");
  const selectionNotice = document.getElementById("quote-selection");
  const defaultNeed = document.querySelector("form.form")?.getAttribute("data-default-need");
  if (defaultNeed && needField && !needField.value) {
    needField.value = defaultNeed;
    if (selectionNotice) {
      selectionNotice.textContent = "Selected service: " + defaultNeed.split(" — ")[0];
      selectionNotice.hidden = false;
    }
  }
  document.querySelectorAll("[data-need]").forEach((el) => {
    el.addEventListener("click", () => {
      const need = el.getAttribute("data-need");
      if (need && needField) {
        needField.value = need;
        if (selectionNotice) {
          selectionNotice.textContent = "Selected service: " + need.split(" — ")[0];
          selectionNotice.hidden = false;
        }
      }
    });
  });

  const form = document.querySelector("form.form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("q-name").value.trim();
    const phone = document.getElementById("q-phone").value.trim();
    const area = document.getElementById("q-area")?.value.trim() || "";
    const service = document.getElementById("q-service")?.value.trim() || "";
    const email = document.getElementById("q-email").value.trim();
    const need = document.getElementById("q-need").value.trim();
    const body = [
      "Quote request from the LRM website",
      "",
      "Name: " + name,
      "Phone: " + phone,
      "Area / postcode: " + area,
      ...(service ? ["Service: " + service] : []),
      ...(email ? ["Email: " + email] : []),
      "",
      "What I need:",
      need
    ].join("\n");
    window.location.href = "mailto:Info@lrm-electrcial-solutions.co.uk?subject=" +
      encodeURIComponent("Quote request — " + name) +
      "&body=" + encodeURIComponent(body);
  });
})();
