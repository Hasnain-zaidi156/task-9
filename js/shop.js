/* Renders the 9-item product grid on shop.html */
const SHOP_PRODUCTS = [
  { name: "Urban Lux High Chair", price: "$2668.15", icon: "chair", image: "images/product-chair.svg" },
  { name: "Mordern Black Hanging Light", price: "$1595.60", icon: "hanging", image: "images/product-light.svg" },
  { name: "Metro Fusion Table", price: "$2238.30", icon: "table", image: "images/product-table.svg" },
  { name: "Lumin Desk Lamp", price: "$1477.80", icon: "lamp", image: "images/product-light.svg" },
  { name: "Timeless Edge Hanging Clock", price: "$1071.60", icon: "clock", image: "images/product-light.svg" },
  { name: "Zenith Pendant Light", price: "$2069.59", icon: "pendant", image: "images/product-light.svg" },
  { name: "Nordic Square Clock", price: "$2352.41", icon: "clock", image: "images/product-light.svg" },
  { name: "Blossom Ceramic Planter", price: "$2352.41", icon: "plant", image: "images/product-chair.svg" },
  { name: "Alloy Bar Stool", price: "$2352.41", icon: "stool", image: "images/product-chair.svg" },
];

function renderShopGrid() {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;
  grid.innerHTML = SHOP_PRODUCTS.map((p) => `
    <a href="product.html" class="product-card">
      <div class="product-thumb">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <p class="product-name">${p.name}</p>
      <div class="stars">★★★★★</div>
      <div class="product-price">${p.price}</div>
    </a>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderShopGrid);
