"use strict";

const shippingThreshold = 150;
const demoShippingCredit = 132;
const storedCart = storage.get("bag", []);
let cart = Array.isArray(storedCart)
  ? storedCart.filter((item) => item && collection.some((p) => p.slug === item.slug) && sizes.some(([eu]) => eu === item.size) &&
    Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 999)
  : [];

function cartButton(action, icon, key) {
  return `<button class="icon-btn" type="button" data-action="${action}" aria-label="${t(key)}">${svg(icon)}</button>`;
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + collection.find((p) => p.slug === item.slug).price * item.quantity, 0);
  $("bag-count").textContent = number(count);
  $("bag-open").setAttribute("aria-label", `${t("bag")} (${number(count)})`);
  $("subtotal").textContent = money(subtotal);
  const progress = Math.min(shippingThreshold, demoShippingCredit + subtotal);
  $("progress").setAttribute("aria-valuenow", progress);
  $("progress").style.setProperty("--progress", `${progress / shippingThreshold * 100}%`);
  $("shipping-value").textContent = `${money(progress)} / ${money(shippingThreshold)}`;
  $("shipping-label").textContent = t(progress === shippingThreshold ? "shippingReady" : "shippingPending");
  const items = $("bag-items");
  items.innerHTML = cart.map((item) => {
    const product = collection.find((p) => p.slug === item.slug);
    return `<article class="line-item" data-id="${item.slug}:${item.size}">
      <img src="${product.thumb}" alt="${photo(product)}" width="76" height="56">
      <div><h3><bdi>${product.name}</bdi></h3><p>${product.colorway[language]} · ${t("sizeSelected", { size:number(item.size) })} · ${money(product.price * item.quantity)}</p>
      <div class="item-qty">${cartButton("decrease", "minus", "decrease")}<span>${number(item.quantity)}</span>${cartButton("increase", "plus", "increase")}</div></div>
      ${cartButton("remove", "close", "remove")}
    </article>`;
  }).join("") || `<p>${t("bagEmpty")}</p>`;
}

function addItem(product, size) {
  const existing = cart.find((item) => item.slug === product.slug && item.size === size);
  if (existing) existing.quantity = Math.min(999, existing.quantity + 1);
  else cart.push({ slug:product.slug, size, quantity:1 });
  storage.set("bag", cart);
  renderCart();
}

$("bag-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const id = button.closest(".line-item").dataset.id;
  const index = cart.findIndex((item) => `${item.slug}:${item.size}` === id);
  const item = cart[index];
  if (!item) return;
  const action = button.dataset.action;
  if (action === "remove" || (action === "decrease" && item.quantity === 1)) cart.splice(index, 1);
  else item.quantity = Math.min(999, item.quantity + (action === "increase" ? 1 : -1));
  storage.set("bag", cart);
  renderCart();
  const lines = [...$("bag-items").querySelectorAll(".line-item")];
  const line = lines.find((line) => line.dataset.id === id) || lines[Math.min(index, lines.length - 1)];
  (line?.querySelector(`[data-action="${action}"]`) ?? $("bag-dialog").querySelector("[data-close]")).focus();
});