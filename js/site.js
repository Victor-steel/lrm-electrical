(function () {
  const nodes = document.querySelectorAll(".reveal");
  const show = (el) => el.classList.add("is-in");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "80px 0px" });
    nodes.forEach((node) => observer.observe(node));
    window.setTimeout(() => {
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) show(node);
      });
    }, 800);
  } else {
    nodes.forEach(show);
  }

  const toggle = document.querySelector(".nav__toggle");
  const panel = document.getElementById("nav-panel");
  if (toggle && panel) {
    const links = Array.from(panel.querySelectorAll("a"));
    const setOpen = (open, restoreFocus) => {
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      document.body.classList.toggle("menu-open", open);
      if (open) links[0]?.focus();
      if (!open && restoreFocus) toggle.focus();
    };
    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true", false);
    });
    links.forEach((link) => link.addEventListener("click", () => setOpen(false, false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false, true);
      if (event.key !== "Tab" || toggle.getAttribute("aria-expanded") !== "true" || !links.length) return;
      if (event.shiftKey && document.activeElement === links[0]) {
        event.preventDefault();
        toggle.focus();
      } else if (!event.shiftKey && document.activeElement === links[links.length - 1]) {
        event.preventDefault();
        toggle.focus();
      } else if (event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        links[links.length - 1].focus();
      }
    });
    window.matchMedia("(min-width: 64rem)").addEventListener("change", (event) => {
      if (event.matches) setOpen(false, false);
    });
  }

  const form = document.querySelector("form.form");
  if (!form) return;

  const needField = document.getElementById("q-need");
  const selectionNotice = document.getElementById("quote-selection");
  const defaultNeed = form.getAttribute("data-default-need");
  if (defaultNeed && needField && !needField.value) {
    needField.value = defaultNeed;
    if (selectionNotice) {
      selectionNotice.textContent = "Selected service: " + defaultNeed.split(" — ")[0];
      selectionNotice.hidden = false;
    }
  }
  document.querySelectorAll("[data-need]").forEach((element) => {
    element.addEventListener("click", () => {
      const need = element.getAttribute("data-need");
      if (!need || !needField) return;
      needField.value = need;
      if (selectionNotice) {
        selectionNotice.textContent = "Selected service: " + need.split(" — ")[0];
        selectionNotice.hidden = false;
      }
    });
  });

  const status = document.getElementById("quote-status");
  const submit = form.querySelector('button[type="submit"]');
  const submitLabel = submit?.querySelector("span");
  const read = (name) => String(new FormData(form).get(name) || "").trim();
  const setStatus = (kind, html) => {
    if (!status) return;
    status.className = "form__status form__status--" + kind;
    status.innerHTML = html;
    status.hidden = false;
    status.focus({ preventScroll: true });
  };
  const fallbackEmail = () => {
    const name = read("name");
    const lines = [
      "Quote request from the LRM website", "",
      "Name: " + name,
      "Phone: " + read("phone"),
      "Area / postcode: " + read("area"),
      ...(read("service") ? ["Service: " + read("service")] : []),
      ...(read("email") ? ["Email: " + read("email")] : []),
      "", "What I need:", read("need")
    ];
    return "mailto:info@lrm-electrical-solutions.co.uk?subject=" + encodeURIComponent("Quote request — " + name) + "&body=" + encodeURIComponent(lines.join("\n"));
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (read("website")) {
      setStatus("success", "<strong>Thanks — your request has been received.</strong>");
      return;
    }

    if (status) status.hidden = true;
    if (submit) submit.disabled = true;
    if (submitLabel) submitLabel.textContent = "Sending…";

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@lrm-electrical-solutions.co.uk", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: read("name"),
          phone: read("phone"),
          email: read("email") || "Not supplied",
          area_or_postcode: read("area"),
          service: read("service") || defaultNeed?.split(" — ")[0] || "Not specified",
          job_details: read("need"),
          source_page: window.location.href,
          referral_source: document.referrer || "Direct or unavailable",
          _subject: "LRM website quote request — " + read("name"),
          _template: "table",
          _captcha: "false"
        })
      });
      const result = await response.json().catch(() => null);
      const success = result && (result.success === true || result.success === "true");
      const awaitingActivation = /activat|confirm your email/i.test(result?.message || "");
      if (!response.ok || !success || awaitingActivation) throw new Error("Submission failed");

      setStatus("success", "<strong>Quote request sent.</strong><span>Thanks — Lewis has received your details and will reply directly.</span>");
      form.reset();
      if (defaultNeed && needField) needField.value = defaultNeed;
    } catch (error) {
      const emailHref = fallbackEmail();
      setStatus("error", '<strong>That did not send.</strong><span>Your details are still here. Try again, <a href="' + emailHref + '">send them by email</a>, call <a href="tel:+447526371410">07526 371410</a> or <a href="https://wa.me/447526371410">WhatsApp Lewis</a>.</span>');
    } finally {
      if (submit) submit.disabled = false;
      if (submitLabel) submitLabel.textContent = "Send quote request";
    }
  });
})();
