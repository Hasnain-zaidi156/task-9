/* Drives the 4-panel checkout flow on checkout.html:
   0 = Customer Information, 1 = Shipping & Payment, 2 = Review, 3 = Order Tracking */

const CHECKOUT_TITLES = [
  { title: "Customer Information", sub: "Provide your required informations to complete the process" },
  { title: "Shipping &amp; Payment", sub: "Choose the payment and shipping method you want" },
  { title: "Review and Confirmation", sub: "Look back one more time to confirm your address and all your products" },
  { title: "Order Tracking", sub: "Look back and update your progress process" },
];

function goToCheckoutStep(index) {
  const panels = document.querySelectorAll(".checkout-panel");
  const trackSteps = document.querySelectorAll("[data-track-step]");
  const tracker = document.querySelector(".step-tracker");
  const titleBlock = document.getElementById("checkout-title");

  panels.forEach((p, i) => p.classList.toggle("active", i === index));

  trackSteps.forEach((s) => {
    const stepIndex = parseInt(s.getAttribute("data-track-step"), 10);
    s.classList.toggle("active", stepIndex === index);
    s.classList.toggle("done", stepIndex < index);
    const icon = s.querySelector(".step-icon");
    if (stepIndex < index) icon.textContent = "✓";
    else icon.textContent = String(stepIndex + 2);
  });

  if (tracker) tracker.style.display = index === 3 ? "none" : "flex";

  const meta = CHECKOUT_TITLES[index];
  if (titleBlock && meta) {
    titleBlock.querySelector("h1").innerHTML = meta.title;
    titleBlock.querySelector("p").textContent = meta.sub;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  const panels = document.querySelectorAll(".checkout-panel");
  if (!panels.length) return;

  document.querySelectorAll("[data-checkout-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = [...panels].findIndex((p) => p.classList.contains("active"));
      if (current < panels.length - 1) goToCheckoutStep(current + 1);
    });
  });

  document.querySelectorAll("[data-checkout-goto]").forEach((btn) => {
    btn.addEventListener("click", () => goToCheckoutStep(parseInt(btn.dataset.checkoutGoto, 10)));
  });

  goToCheckoutStep(0);
});
