"use strict";

const storedWish = storage.get("wishlist", []);
const wishlist = new Set(Array.isArray(storedWish) ? storedWish.filter((slug) => collection.some((p) => p.slug === slug)) : []);

function renderWishlist(product) {
  const saved = wishlist.has(product.slug);
  $("save").setAttribute("aria-pressed", saved);
  $("save").setAttribute("aria-label", t(saved ? "unsave" : "save"));
  $("wishlist-open").classList.toggle("is-saved", wishlist.size > 0);
  $("wishlist-open").setAttribute("aria-label", `${t("wishlist")} (${number(wishlist.size)})`);
  $("wish-items").innerHTML = [...wishlist].map((slug) => {
    const entry = collection.find((p) => p.slug === slug);
    return `<article class="line-item"><img src="${entry.thumb}" width="76" height="56" alt="${photo(entry)}"><div><h3><bdi>${entry.name}</bdi></h3>
      <p>${entry.colorway[language]} · ${money(entry.price)}</p><button class="text-btn" data-view="${entry.slug}" type="button">${t("openModel", { name:entry.name })}</button></div>
      <button class="icon-btn" data-remove="${entry.slug}" type="button" aria-label="${t("remove")}">${svg("close")}</button></article>`;
  }).join("") || `<p>${t("wishlistEmpty")}</p>`;
}

function toggleWish(product) {
  if (wishlist.has(product.slug)) wishlist.delete(product.slug);
  else wishlist.add(product.slug);
  storage.set("wishlist", [...wishlist]);
  renderWishlist(collection[activeIndex]);
  notify(wishlist.has(product.slug) ? "saved" : "removed");
}

$("wish-items").addEventListener("click", (event) => {
  const view = event.target.closest("[data-view]");
  const remove = event.target.closest("[data-remove]");
  if (view) {
    $("wish-dialog").close();
    requestProduct(collection.findIndex((p) => p.slug === view.dataset.view));
  }
  if (remove) {
    const index = [...$("wish-items").querySelectorAll("[data-remove]")].indexOf(remove);
    toggleWish(collection.find((p) => p.slug === remove.dataset.remove));
    const remaining = $("wish-items").querySelectorAll("[data-remove]");
    (remaining[Math.min(index, remaining.length - 1)] ?? $("wish-dialog").querySelector("[data-close]")).focus();
  }
});