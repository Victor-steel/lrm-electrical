(function () {
  if (!document.querySelector(".whatsapp-tab")) {
    document.body.insertAdjacentHTML("beforeend", '<a class="whatsapp-tab" href="https://wa.me/447526371410" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Lewis at LRM Electrical Solutions (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.52-.074-.149-.669-1.612-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.078 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.273-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.893-9.884a9.83 9.83 0 0 1 6.99 2.898 9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.438 9.884-9.892 9.884m8.413-18.297A11.82 11.82 0 0 0 12.06 0C5.51 0 .175 5.335.172 11.887c0 2.096.547 4.142 1.588 5.946L.062 24l6.31-1.656a11.87 11.87 0 0 0 5.684 1.448h.005c6.552 0 11.888-5.335 11.891-11.887a11.82 11.82 0 0 0-3.488-8.417"/></svg><span>WhatsApp Lewis</span></a>');
  }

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
  const submitLabelText = submitLabel?.textContent || "Send quote request";
  const read = (name) => String(new FormData(form).get(name) || "").trim();
  const setStatus = (kind, html) => {
    if (!status) return;
    status.className = "form__status form__status--" + kind;
    status.innerHTML = html;
    status.hidden = false;
    status.focus({ preventScroll: true });
  };

  if (new URLSearchParams(window.location.search).get("enquiry") === "sent") {
    setStatus("success", "<strong>Quote request sent.</strong><span>Thanks — Lewis has received your details and will reply directly.</span>");
    window.history.replaceState({}, "", window.location.pathname + window.location.hash);
  }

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
      const customerEmail = read("email");
      const payload = {
        name: read("name"),
        phone: read("phone"),
        email: customerEmail,
        area: read("area"),
        service: read("service") || defaultNeed?.split(" — ")[0] || "Not specified",
        message: read("message"),
        _subject: "New LRM quote request — " + read("name"),
        _template: "basic",
        _captcha: "false"
      };
      if (customerEmail) payload._replyto = customerEmail;

      let response;
      try {
        response = await fetch("https://formsubmit.co/ajax/info@lrm-electrical-solutions.co.uk", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
      } catch (networkError) {
        // Keep the form usable if the AJAX request is blocked: submit it directly
        // to FormSubmit using the form action instead of opening an email app.
        form.submit();
        return;
      }
      const result = await response.json().catch(() => null);
      const success = result && (result.success === true || result.success === "true");
      const awaitingActivation = /activat|confirm your email/i.test(result?.message || "");
      if (!response.ok || !success || awaitingActivation) {
        setStatus("error", '<strong>That did not send.</strong><span>Please call <a href="tel:+447526371410">07526 371410</a> or <a href="https://wa.me/447526371410">WhatsApp Lewis</a> while email delivery is restored.</span>');
        return;
      }

      setStatus("success", "<strong>Quote request sent.</strong><span>Thanks — Lewis has received your details and will reply directly.</span>");
      form.reset();
      if (defaultNeed && needField) needField.value = defaultNeed;
    } catch (error) {
      setStatus("error", '<strong>That did not send.</strong><span>Your details are still here. Try again, call <a href="tel:+447526371410">07526 371410</a> or <a href="https://wa.me/447526371410">WhatsApp Lewis</a>.</span>');
    } finally {
      if (submit) submit.disabled = false;
      if (submitLabel) submitLabel.textContent = submitLabelText;
    }
  });
})();
