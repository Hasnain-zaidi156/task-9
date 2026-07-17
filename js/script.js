/* ==========================================================================
   FURNITUR — shared script
   ========================================================================== */

/* ---------- Inline SVG "product photo" icon set (no external images needed) ---------- */
const ICONS = {
  chair: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="18" width="52" height="34" rx="4" fill="#1b1b1b"/><path d="M28 52 L24 84 M72 52 L76 84 M30 66 H70" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/></svg>`,
  stool: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="26" rx="26" ry="8" fill="#1b1b1b"/><path d="M28 30 L20 86 M72 30 L80 86 M50 34 L50 84 M32 60 H68" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/></svg>`,
  sofa: `<svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="34" width="100" height="40" rx="10" fill="#2f4f45"/><rect x="10" y="20" width="26" height="30" rx="8" fill="#2f4f45"/><rect x="84" y="20" width="26" height="30" rx="8" fill="#2f4f45"/><rect x="18" y="74" width="8" height="14" rx="2" fill="#8a5a34"/><rect x="94" y="74" width="8" height="14" rx="2" fill="#8a5a34"/></svg>`,
  armchair: `<svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 40 Q20 15 50 15 Q80 15 80 40 V70 H20 Z" fill="#6f8f9c"/><rect x="14" y="40" width="12" height="34" rx="6" fill="#6f8f9c"/><rect x="74" y="40" width="12" height="34" rx="6" fill="#6f8f9c"/><rect x="18" y="70" width="64" height="14" rx="4" fill="#6f8f9c"/><path d="M24 84 L18 104 M76 84 L82 104" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/></svg>`,
  lamp: `<svg viewBox="0 0 80 110" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40 100 V60" stroke="#3a3a3a" stroke-width="5"/><path d="M40 60 L64 30" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="100" r="12" fill="#3a3a3a"/><path d="M54 18 L74 32 L60 46 Z" fill="#4a4a4a"/></svg>`,
  pendant: `<svg viewBox="0 0 80 110" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="0" x2="40" y2="46" stroke="#3a3a3a" stroke-width="3"/><path d="M14 46 L66 46 L50 78 L30 78 Z" fill="#5c5c5c"/></svg>`,
  hanging: `<svg viewBox="0 0 90 110" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="45" y1="0" x2="45" y2="40" stroke="#2a2a2a" stroke-width="2"/><path d="M20 40 L70 40 L45 78 Z" fill="none" stroke="#2a2a2a" stroke-width="3"/><line x1="20" y1="40" x2="70" y2="40" stroke="#2a2a2a" stroke-width="3"/><circle cx="45" cy="55" r="5" fill="#d9a441"/></svg>`,
  bronze: `<svg viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="0" x2="30" y2="30" stroke="#7a4a1c" stroke-width="2"/><path d="M16 30 Q30 20 44 30 L40 50 Q30 58 20 50 Z" fill="#b3752c"/><line x1="65" y1="0" x2="65" y2="46" stroke="#7a4a1c" stroke-width="2"/><path d="M50 46 Q65 34 80 46 L74 72 Q65 82 56 72 Z" fill="#c98a3a"/><line x1="100" y1="0" x2="100" y2="18" stroke="#7a4a1c" stroke-width="2"/><path d="M86 18 Q100 8 114 18 L108 40 Q100 48 92 40 Z" fill="#a8681f"/></svg>`,
  table: `<svg viewBox="0 0 110 90" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="20" width="98" height="10" rx="2" fill="#1b1b1b"/><path d="M14 30 L10 80 M96 30 L100 80" stroke="#1b1b1b" stroke-width="5" stroke-linecap="round"/></svg>`,
  clock: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#1b1b1b" stroke-width="5"/><line x1="50" y1="50" x2="50" y2="26" stroke="#1b1b1b" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="50" x2="68" y2="56" stroke="#1b1b1b" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#1b1b1b"/></svg>`,
  plant: `<svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40 70 C20 60 20 30 40 24 C60 30 60 60 40 70 Z" fill="#4a6b3a"/><path d="M40 70 C55 62 60 42 48 30" stroke="#3a5730" stroke-width="3" fill="none"/><path d="M26 70 H54 L50 96 H30 Z" fill="#6f4a2e"/></svg>`,
  card: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="56" height="36" rx="5" fill="#e6e4e1"/><circle cx="24" cy="20" r="10" fill="#c0392b" opacity="0.85"/><circle cx="36" cy="20" r="10" fill="#d9a441" opacity="0.85"/></svg>`,
  truck: `<svg viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="10" width="30" height="18" rx="2" fill="#1b1b1b"/><path d="M32 16 H48 L56 24 V28 H32 Z" fill="#5c5c5c"/><circle cx="14" cy="30" r="5" fill="#1b1b1b"/><circle cx="46" cy="30" r="5" fill="#1b1b1b"/></svg>`,
};

function iconMarkup(name) {
  return ICONS[name] || ICONS.chair;
}

/* ---------- Icon helpers for "why choose us" & payment glyphs ---------- */
const LINE_ICONS = {
  globe: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.8 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.8-3.8-9s1.3-6.4 3.8-9z"/></svg>`,
  box: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 8l9-5 9 5-9 5-9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>`,
  phone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 4c0 9 7 16 16 16l3-4-6-3-2 2c-3-1.5-5-3.5-6.5-6.5l2-2-3-6z"/></svg>`,
  mail: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
  cardIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>`,
  badge: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/></svg>`,
};

/* ---------- Mobile nav toggle ---------- */
function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const isOpen = nav.style.display === "block";
    nav.style.display = isOpen ? "" : "block";
    if (!isOpen) {
      nav.style.position = "absolute";
      nav.style.top = "88px";
      nav.style.left = "0";
      nav.style.right = "0";
      nav.style.background = "#fff";
      nav.style.borderBottom = "1px solid var(--color-line)";
      nav.style.padding = "20px 32px";
    }
    const list = nav.querySelector("ul");
    if (list) {
      list.style.flexDirection = isOpen ? "" : "column";
      list.style.gap = isOpen ? "" : "18px";
    }
  });
}

/* ---------- Render icons wherever a placeholder exists ---------- */
function renderIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = iconMarkup(el.getAttribute("data-icon"));
  });
  root.querySelectorAll("[data-line-icon]").forEach((el) => {
    el.innerHTML = LINE_ICONS[el.getAttribute("data-line-icon")] || "";
  });
}

/* ---------- Toast ---------- */
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- Generic single-select pill/dot groups ---------- */
function initSelectGroups() {
  document.querySelectorAll("[data-select-group]").forEach((group) => {
    group.addEventListener("click", (e) => {
      const target = e.target.closest("[data-option]");
      if (!target) return;
      group.querySelectorAll("[data-option]").forEach((o) => o.classList.remove("selected"));
      target.classList.add("selected");
    });
  });
}

/* ---------- Filter tabs (home featured products) ---------- */
function initFilterTabs() {
  document.querySelectorAll(".filter-tabs").forEach((tabs) => {
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      tabs.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}

/* ---------- Quantity controls ---------- */
function initQtyControls() {
  document.querySelectorAll(".qty-control").forEach((control) => {
    const input = control.querySelector("input");
    control.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        let val = parseInt(input.value, 10) || 1;
        val = btn.dataset.action === "inc" ? val + 1 : Math.max(1, val - 1);
        input.value = val;
        input.dispatchEvent(new Event("change"));
      });
    });
  });
}

/* ---------- FAQ accordion ---------- */
function initFaq() {
  document.querySelectorAll(".faq-item .faq-question").forEach((q) => {
    q.addEventListener("click", () => {
      const item = q.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      item.parentElement.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}

/* ---------- Testimonial slider (dots only, simple rotate) ---------- */
function initTestimonialDots() {
  document.querySelectorAll(".dots").forEach((dots) => {
    dots.addEventListener("click", (e) => {
      const dot = e.target.closest("span");
      if (!dot) return;
      [...dots.children].forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
    });
  });
}

/* ---------- Shipping / payment option selection ---------- */
function initOptionCards(selector) {
  document.querySelectorAll(selector).forEach((group) => {
    group.querySelectorAll(".shipping-option, .payment-option").forEach((card) => {
      card.addEventListener("click", () => {
        group.querySelectorAll(".shipping-option, .payment-option").forEach((c) => c.classList.remove("selected"));
        card.classList.add("selected");
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      });
    });
  });
}

/* ---------- Checkout step navigation ---------- */
function initCheckoutSteps() {
  const panels = document.querySelectorAll(".checkout-panel");
  const steps = document.querySelectorAll(".step-tracker .step");
  if (!panels.length || document.querySelector("[data-track-step]")) return;

  function goToStep(index) {
    panels.forEach((p, i) => p.classList.toggle("active", i === index));
    steps.forEach((s, i) => {
      s.classList.toggle("active", i === index);
      s.classList.toggle("done", i < index);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-next-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = [...panels].findIndex((p) => p.classList.contains("active"));
      if (current < panels.length - 1) goToStep(current + 1);
    });
  });

  document.querySelectorAll("[data-goto-step]").forEach((btn) => {
    btn.addEventListener("click", () => goToStep(parseInt(btn.dataset.gotoStep, 10)));
  });

  goToStep(0);
}

/* ---------- Add to cart / love buttons feedback ---------- */
function initActionButtons() {
  document.querySelectorAll("[data-add-cart]").forEach((btn) => {
    btn.addEventListener("click", () => showToast("Added to your cart"));
  });
  document.querySelectorAll("[data-love]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active-love");
      showToast(btn.classList.contains("active-love") ? "Saved to your love list" : "Removed from love list");
    });
  });
  document.querySelectorAll("[data-remove-line]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const line = btn.closest(".cart-line");
      if (line) line.remove();
      showToast("Item removed from cart");
    });
  });
}

/* ---------- Simple client-side form guard (no backend) ---------- */
function initFormGuards() {
  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("This is a front-end demo — no data is sent anywhere.");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderIcons();
  initNavToggle();
  initSelectGroups();
  initFilterTabs();
  initQtyControls();
  initFaq();
  initTestimonialDots();
  initOptionCards(".shipping-list");
  initOptionCards(".payment-list");
  initCheckoutSteps();
  initActionButtons();
  initFormGuards();
});
