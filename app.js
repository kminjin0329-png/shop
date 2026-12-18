import {
  addProductToCart,
  calculateCartSummary,
  removeProductFromCart,
  summarize,
} from "./cart.js";
import { loadCart, saveCart } from "./storage.js";

const productsElement = document.querySelector("#products");
const messageElement = document.querySelector("#message");
const countElement = document.querySelector("#count");
const emptyMessage = document.querySelector("#empty-message");
const searchInput = document.querySelector("#search-input");
const categoryTabs = document.querySelectorAll(".category-tab");
const cartButton = document.querySelector("#cart-button");
const cartClose = document.querySelector("#cart-close");
const cartDrawer = document.querySelector("#cart-drawer");
const cartOverlay = document.querySelector("#drawer-overlay");
const cartItemsElement = document.querySelector("#cart-items");
const cartCountElement = document.querySelector("#cart-count");
const cartTotalElement = document.querySelector("#cart-total");
const summaryElement = document.querySelector("#summary");
const toast = document.querySelector("#toast");

const productImages = {
  P01: "./images/mug-photo.png",
  P02: "./images/pouch-photo.png",
  P03: "./images/note-photo.png",
};

const productDetails = {
  P01: {
    category: "daily",
    description: "따뜻한 한 잔을 더 편안하게 만드는 데일리 머그컵",
    badge: "BEST",
  },
  P02: {
    category: "carry",
    description: "작은 소지품을 깔끔하게 담는 휴대용 파우치",
    badge: "NEW",
  },
  P03: {
    category: "stationery",
    description: "매일의 기록을 더 오래 남기는 감성 노트",
    badge: "추천",
  },
};

let products = [];
let activeCategory = "all";
let searchQuery = "";
const state = {
  cart: [],
};
let toastTimer;

function formatPrice(price) {
  return `${price.toLocaleString("ko-KR")}원`;
}

function createProductCard(product) {
  const details = productDetails[product.id] ?? {};
  const card = document.createElement("li");
  card.className = "product-card";
  card.dataset.id = product.id;
  card.dataset.category = details.category ?? "daily";

  const visual = document.createElement("div");
  visual.className = "product-visual";

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = productImages[product.id] ?? "";
  image.alt = `${product.name} 사진`;
  visual.append(image);

  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = details.badge ?? "추천";
  visual.append(badge);

  const info = document.createElement("div");
  info.className = "product-info";

  const meta = document.createElement("div");
  meta.className = "product-meta";

  const recommendation = document.createElement("span");
  recommendation.textContent = "바람상점 추천";

  const rating = document.createElement("span");
  rating.className = "product-rating";
  rating.textContent = "★ 4.9";
  meta.append(recommendation, rating);

  const name = document.createElement("h3");
  name.textContent = product.name;

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = details.description ?? "일상을 더 편안하게 만드는 상품";

  const buyRow = document.createElement("div");
  buyRow.className = "product-buy-row";

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);

  const addButton = document.createElement("button");
  addButton.className = "add-button";
  addButton.type = "button";
  addButton.textContent = `${product.name} 담기`;
  addButton.addEventListener("click", () => addToCart(product));

  buyRow.append(price, addButton);
  info.append(meta, name, description, buyRow);
  card.append(visual, info);
  return card;
}

function getFilteredProducts() {
  return products.filter((product) => {
    const details = productDetails[product.id] ?? {};
    const matchesCategory = activeCategory === "all" || details.category === activeCategory;
    const matchesSearch = product.name.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const fragment = document.createDocumentFragment();
  const filteredProducts = getFilteredProducts();

  countElement.textContent = `상품 ${filteredProducts.length}개`;

  filteredProducts.forEach((product) => {
    fragment.append(createProductCard(product));
  });

  productsElement.replaceChildren(fragment);
  emptyMessage.hidden = filteredProducts.length > 0;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
}

function addToCart(product) {
  update(() => addProductToCart(state.cart, product));
  showToast(`${product.name}을(를) 장바구니에 담았습니다.`);
}

function removeFromCart(productId) {
  update(() => removeProductFromCart(state.cart, productId));
}

function update(change) {
  try {
    state.cart = change();
    saveCart(localStorage, state.cart);
    messageElement.textContent = "";
    renderCart();
  } catch (error) {
    messageElement.textContent =
      `${error.message} (1~99 사이의 정수만 입력할 수 있습니다)`;
  }
}

function renderCart() {
  const fragment = document.createDocumentFragment();
  const summary = calculateCartSummary(state.cart);
  const cartSummary = summarize(
    state.cart.map((item) => ({
      productId: item.id,
      quantity: item.quantity,
    })),
    products
  );

  state.cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const image = document.createElement("img");
    image.src = productImages[item.id] ?? "";
    image.alt = "";

    const info = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const quantity = document.createElement("span");
    quantity.textContent = `${formatPrice(item.price)} × ${item.quantity}`;
    info.append(name, quantity);

    const quantityControl = document.createElement("div");
    quantityControl.className = "quantity-control";

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.textContent = "-";
    decreaseButton.setAttribute("aria-label", `${item.name} 수량 줄이기`);
    decreaseButton.disabled = item.quantity <= 1;
    decreaseButton.addEventListener("click", () => {
      update(() => {
        item.quantity = parseInt(item.quantity - 1, 10);
        return state.cart;
      });
    });

    const quantityValue = document.createElement("span");
    quantityValue.className = "quantity-value";
    quantityValue.textContent = String(item.quantity);

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.textContent = "+";
    increaseButton.setAttribute("aria-label", `${item.name} 수량 늘리기`);
    increaseButton.disabled = item.quantity >= 99;
    increaseButton.addEventListener("click", () => {
      update(() => {
        item.quantity = parseInt(item.quantity + 1, 10);
        return state.cart;
      });
    });

    quantityControl.append(decreaseButton, quantityValue, increaseButton);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "삭제";
    removeButton.addEventListener("click", () => removeFromCart(item.id));

    info.append(quantityControl);
    cartItem.append(image, info, removeButton);
    fragment.append(cartItem);
  });

  cartItemsElement.replaceChildren(fragment);
  cartCountElement.textContent = String(summary.count);
  cartTotalElement.textContent = formatPrice(cartSummary.payable);
  summaryElement.textContent =
    `소계 ${formatPrice(cartSummary.subtotal)} · ` +
    `배송비 ${formatPrice(cartSummary.shipping)}`;

  if (state.cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.textContent = "장바구니가 비어 있습니다.";
    cartItemsElement.append(empty);
  }
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  document.body.classList.add("drawer-open");
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
  document.body.classList.remove("drawer-open");
}

async function loadProducts() {
  try {
    const response = await fetch("./products.json");

    if (!response.ok) {
      messageElement.textContent = `상품 데이터를 불러오지 못했습니다. (HTTP ${response.status})`;
      productsElement.replaceChildren();
      return;
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      messageElement.textContent = "상품 데이터 형식이 올바르지 않습니다.";
      productsElement.replaceChildren();
      return;
    }

    products = data.filter(
      (product) =>
        product !== null &&
        typeof product === "object" &&
        Number.isInteger(product.price) &&
        product.price >= 0
    );

    if (products.length === 0) {
      messageElement.textContent = "등록된 상품이 없습니다.";
      productsElement.replaceChildren();
      return;
    }

    const restoredCart = loadCart(localStorage, products);
    state.cart = restoredCart.cart;
    messageElement.textContent = restoredCart.warning ?? "";
    renderProducts();
    renderCart();
  } catch (error) {
    messageElement.textContent = "상품 데이터를 불러오지 못했습니다.";
    productsElement.replaceChildren();
    console.error(error);
  }
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.category;
    categoryTabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    renderProducts();
  });
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim();
  renderProducts();
});

cartButton.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
  }
});

loadProducts();

