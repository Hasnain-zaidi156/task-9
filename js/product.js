/* Product detail page: thumbnail gallery + product-detail/delivery tabs */

function initGallery() {
  const main = document.getElementById("pd-main-image");
  const thumbs = document.getElementById("pd-thumbs");
  if (!main || !thumbs) return;

  thumbs.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    thumbs.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const imgUrl = btn.getAttribute("data-img-thumb");
    const mainImg = main.querySelector("img");
    if (imgUrl && mainImg) mainImg.src = imgUrl;
  });
}

function initProductTabs() {
  const tabButtons = document.querySelectorAll(".tab-row [data-tab]");
  const panels = document.querySelectorAll("[data-tab-panel]");
  if (!tabButtons.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.getAttribute("data-tab");
      panels.forEach((p) => {
        p.style.display = p.getAttribute("data-tab-panel") === target ? "grid" : "none";
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initGallery();
  initProductTabs();
});
