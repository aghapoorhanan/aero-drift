"use strict";

let activeIndex = defaultIndex;
let queuedProduct = null;
let pendingIndex = null;
let autoplay = 0;
let userInteracted = false;
let toastTimer;
let draftSize;
const selectedSizes = new Map();
const imageLoads = new Map();

const productSources = (product) => product.small + " 800w, " + product.display + " 1280w, " + product.full + " 2048w";

function preloadProduct(product) {
  if (!imageLoads.has(product.slug)) {
    const image = new Image();
    image.sizes = $("hero-shoe").sizes;
    image.srcset = productSources(product);
    image.src = product.display;
    imageLoads.set(product.slug, image.decode().then(() => true, () => {
      imageLoads.delete(product.slug);
      return false;
    }));
  }
  return imageLoads.get(product.slug);
}

function applyTheme(product) {
  const mix = (color, base, amount) => `color-mix(in srgb, ${color} ${amount}%, ${base})`;
  const accent = product.accent, light = product.light;
  const palette = {
    bg:mix(light,"#100e0e",22), rail:mix(light,"#131110",12), highlight:light, ambient:accent,
    text:mix(accent,"#fffaf6",9), muted:mix(accent,"#c0b9b9",22), accent,
    line:mix(accent,"transparent",24), grid:mix(accent,"transparent",9),
    shadow:mix(light,"#040303cf",14), "shoe-shadow":mix(light,"#060303a8",14),
    icon:mix(accent,"#fffaf6",76), gold:mix(accent,"#ffcf82",22), "gold-edge":mix(accent,"#d1a26d6a",16),
    thumb:mix(light,"#1b1716",39), active:mix(light,"#211715",78), button:mix(light,"#191716",22),
    "button-text":mix(light,"#110e0d",15), "progress-bg":mix(light,"#2b2424",57), "progress-color":accent,
    "hex-edge":mix(accent,"transparent",42), surface:mix(light,"#171413",30), "model-color":product.color
  };
  Object.entries(palette).forEach(([key, value]) => document.body.style.setProperty("--" + key, value));
  document.querySelector('meta[name="theme-color"]').content = product.light;
}

function renderProduct(product, replaceTitle = true) {
  if (replaceTitle) setHeroTitle(product);
  $("hero-shoe").srcset = productSources(product);
  $("hero-shoe").src = product.display;
  $("hero-shoe").alt = photo(product);
  $("avatar").src = product.thumb;
  $("avatar").alt = photo(product);
  $("model").textContent = product.name;
  $("model-number").textContent = modelNumber(product.id) + " / " + modelNumber(collection.length);
  $("poster-number").textContent = modelNumber(product.id);
  $("colorway").textContent = product.colorway[language];
  $("description").textContent = product.description[language];
  $("price").textContent = money(product.price);
  $("points").textContent = number(2230);
  $("structured").textContent = JSON.stringify({
    "@context":"https://schema.org", "@type":"Product", name:product.name,
    brand:{"@type":"Brand", name:"AERO DRIFT"}, category:t("running"),
    color:product.colorway[language], description:product.description[language], image:product.full
  });
  positionCarousel(activeIndex);
  updateSizeLabel();
  renderWishlist(product);
}

async function requestProduct(index, direction = Math.sign(index - activeIndex), automatic = false) {
  if (!automatic) stopAutoplay();
  if (index === pendingIndex) {
    queuedProduct = null;
    return;
  }
  queuedProduct = { index, direction, automatic };
  if (pendingIndex !== null) return;

  while (queuedProduct) {
    const item = queuedProduct;
    queuedProduct = null;
    if (item.index === activeIndex) continue;
    const product = collection[item.index];
    pendingIndex = item.index;
    const decoded = await preloadProduct(product);
    if (!decoded) {
      notify("imageError");
      pendingIndex = null;
      continue;
    }
    const sign = (item.direction || 1) * (language === "fa" ? -1 : 1);
    resetProductAnimations();
    await animateProduct(false, sign);
    resetProductAnimations();

    const hadTileFocus = $("track").contains(document.activeElement);
    activeIndex = item.index;
    applyTheme(product);
    renderProduct(product);
    if (hadTileFocus) tiles[activeIndex].focus({ preventScroll:true });
    if (!item.automatic) $("announcement").textContent = photo(product);
    await animateProduct(true, sign);
    resetProductAnimations();
    pendingIndex = null;
    warmNeighbors();
  }
}

function warmNeighbors() {
  const index = activeIndex;
  const warm = () => {
    if (activeIndex !== index) return;
    preloadProduct(collection[(index + 1) % collection.length]);
    preloadProduct(collection[(index + collection.length - 1) % collection.length]);
  };
  if ("requestIdleCallback" in window) requestIdleCallback(warm, { timeout:800 });
  else setTimeout(warm, 280);
}

function stopAutoplay() {
  userInteracted = true;
  clearInterval(autoplay);
  autoplay = 0;
  if (queuedProduct?.automatic) queuedProduct = null;
}

function scheduleAutoplay() {
  clearInterval(autoplay);
  if (reducedMotion.matches || userInteracted || document.hidden) return;
  autoplay = setInterval(() => requestProduct((activeIndex + 1) % collection.length, 1, true), 4200);
}

function notify(key) {
  const toast = $("toast");
  clearTimeout(toastTimer);
  toast.textContent = t(key);
  toast.classList.add("visible");
  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
    toast.textContent = "";
  }, 2700);
}

function updateSizeLabel() {
  const size = selectedSizes.get(collection[activeIndex].slug);
  $("size-button-label").textContent = size ? t("sizeSelected", { size:number(size) }) : t("sizeGuide");
}

function renderSizes() {
  $("size-rows").innerHTML = sizes.map(([eu, us, uk, foot]) =>
    `<tr><td><button class="size-choice" type="button" data-size="${eu}" aria-label="EU ${number(eu)}" aria-pressed="${eu === draftSize}">${number(eu)}</button></td><td>${number(us)}</td><td>${number(uk)}</td><td>${number(foot)}</td></tr>`).join("");
  $("size-confirm").disabled = !draftSize;
}

function showDialog(id, focusSelector = "[data-close]") {
  const dialog = $(id);
  if (dialog.open) return;
  const opener = document.activeElement;
  dialog.showModal();
  (dialog.querySelector(focusSelector) ?? dialog.querySelector("[data-close]")).focus();
  dialog.addEventListener("close", () => opener?.focus({ preventScroll:true }), { once:true });
}

function showSizes(required = false) {
  draftSize = selectedSizes.get(collection[activeIndex].slug);
  $("size-instruction").textContent = t(required ? "sizeRequired" : "chooseSize");
  $("size-dialog").dataset.product = collection[activeIndex].slug;
  renderSizes();
  showDialog("size-dialog", '.size-choice[aria-pressed="true"], .size-choice');
  if (draftSize) $("size-rows").querySelector('[aria-pressed="true"]').focus();
}

function addCurrent() {
  const product = collection[activeIndex];
  const size = selectedSizes.get(product.slug);
  if (!size) {
    showSizes(true);
    return;
  }
  addItem(product, size);
  notify("added");
  play($("add"), [{ scale:"1" }, { scale:".96" }, { scale:"1" }], { duration:380, easing:entranceEase });
  flyToBag().then(() => play($("bag-count"), [{ scale:".83" }, { scale:"1.46" }, { scale:".91" }, { scale:"1" }], { duration:420, easing:entranceEase }));
}

function initialize() {
  setLanguage(language);
  buildCarousel();
  applyTheme(collection[activeIndex]);
  renderProduct(collection[activeIndex]);
  renderCart();
  setupParallax();
  setupPointerNavigation();
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("theme-ready")));
  animateProduct(true, 1, true).then(() => {
    if (pendingIndex === null) resetProductAnimations();
    scheduleAutoplay();
  });
  tiles.forEach((tile, index) => play(tile, [{ opacity:0, translate:"0 16px", scale:".92" }, { opacity:1, translate:"0 -3px", scale:"1.03" }, { translate:"0 0", scale:"1" }],
    { duration:510, delay:155 + index * 34, easing:entranceEase }));

  document.addEventListener("pointerdown", stopAutoplay, { once:true, capture:true });
  document.addEventListener("click", stopAutoplay, { once:true, capture:true });
  document.addEventListener("keydown", stopAutoplay, { once:true, capture:true });
  document.addEventListener("visibilitychange", scheduleAutoplay);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) document.getAnimations().forEach((animation) => animation.cancel());
    scheduleAutoplay();
  });

  $("previous").addEventListener("click", () => stepProduct(-1));
  $("next").addEventListener("click", () => stepProduct(1));
  $("language").addEventListener("click", () => {
    setLanguage(language === "fa" ? "en" : "fa");
    renderProduct(collection[activeIndex], false);
    renderCart();
    play($("showcase"), [{ opacity:.78 }, { opacity:1 }], { duration:240, easing:entranceEase });
  });
  $("save").addEventListener("click", () => toggleWish(collection[activeIndex]));
  $("wishlist-open").addEventListener("click", () => showDialog("wish-dialog"));
  $("bag-open").addEventListener("click", () => showDialog("bag-dialog"));
  $("size-open").addEventListener("click", () => showSizes());
  $("add").addEventListener("click", addCurrent);
  $("size-rows").addEventListener("click", (event) => {
    const button = event.target.closest("[data-size]");
    if (!button) return;
    draftSize = Number(button.dataset.size);
    $("size-rows").querySelectorAll(".size-choice").forEach((choice) => choice.setAttribute("aria-pressed", choice === button));
    $("size-confirm").disabled = false;
  });
  $("size-confirm").addEventListener("click", () => {
    if (!draftSize) return;
    selectedSizes.set($("size-dialog").dataset.product, draftSize);
    $("size-dialog").close();
    updateSizeLabel();
    notify("sizeConfirmed");
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const all = dialog.querySelectorAll("button:not(:disabled), a[href]");
      if (event.shiftKey && document.activeElement === all[0]) { event.preventDefault(); all[all.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === all[all.length - 1]) { event.preventDefault(); all[0].focus(); }
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || document.querySelector("dialog[open]") || event.target.matches("input,textarea,select,[contenteditable]")) return;
    const rtl = language === "fa" ? -1 : 1;
    const commands = { ArrowLeft:() => stepProduct(-rtl), ArrowRight:() => stepProduct(rtl), ArrowUp:() => stepProduct(-1),
      ArrowDown:() => stepProduct(1), KeyX:() => showSizes(), KeyY:() => toggleWish(collection[activeIndex]), KeyB:addCurrent };
    const command = commands[event.code];
    if (!command || (smallCarousel.matches && ["ArrowUp", "ArrowDown"].includes(event.code))) return;
    event.preventDefault();
    command();
  });
}

initialize();