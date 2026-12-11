"use strict";

const smallCarousel = matchMedia("(max-width:680px)");
const tiles = [];

function buildCarousel() {
  collection.forEach((product, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tile";
    button.innerHTML = `${product.fresh ? '<span class="flag"></span>' : ""}`;
    button.addEventListener("click", () => requestProduct(index));
    tiles.push(button);
    $("track").append(button);
  });
  smallCarousel.addEventListener("change", () => positionCarousel(activeIndex, false));
}

function positionCarousel(index, updateLabels = true) {
  const shown = smallCarousel.matches ? 5 : 7;
  const start = Math.max(0, Math.min(collection.length - shown, index - Math.floor(shown / 2)));
  const rtl = language === "fa";
  $("track").style.setProperty("--track-index", (rtl ? 1 : -1) * start);
  const slot = index - start;
  $("carousel").style.setProperty("--marker-slot", rtl ? shown - 1 - slot : slot);
  tiles.forEach((button, i) => {
    const product = collection[i];
    button.setAttribute("aria-pressed", i === index);
    button.inert = i < start || i >= start + shown;
    if (!button.inert && !button.querySelector("img")) {
      const image = new Image(112, 62);
      image.decoding = "async";
      image.alt = "";
      image.src = product.thumb;
      button.prepend(image);
    }
    if (updateLabels) {
      button.setAttribute("aria-label", photo(product) + (product.fresh ? ", " + t("fresh") : ""));
      const badge = button.querySelector(".flag");
      if (badge) badge.textContent = t("fresh");
    }
  });
  $("selection-count").textContent = modelNumber(index + 1) + " / " + modelNumber(collection.length);
}

function stepProduct(delta) {
  const base = queuedProduct?.index ?? pendingIndex ?? activeIndex;
  requestProduct((base + delta + collection.length) % collection.length, delta);
}

function setupPointerNavigation() {
  let lastWheel = 0, amount = 0, consumed = false, touchStart = null;
  const desktop = matchMedia("(min-width:901px) and (pointer:fine)");
  $("showcase").addEventListener("wheel", (event) => {
    if (!desktop.matches || window.innerHeight < 575 || event.ctrlKey) return;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const delta = horizontal ? event.deltaX * (language === "fa" ? -1 : 1) : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    stopAutoplay();
    const now = performance.now();
    if (now - lastWheel > 165) { amount = 0; consumed = false; }
    lastWheel = now;
    if (consumed) return;
    amount += delta * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? 110 : 1);
    if (Math.abs(amount) < 24) return;
    consumed = true;
    stepProduct(Math.sign(amount));
  }, { passive:false });

  for (const el of [$("poster"), $("carousel")]) {
    el.addEventListener("touchstart", (event) => {
      touchStart = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive:true });
    el.addEventListener("touchcancel", () => { touchStart = null; });
    el.addEventListener("touchend", (event) => {
      if (!touchStart) return;
      const x = event.changedTouches[0].clientX - touchStart.clientX;
      const y = event.changedTouches[0].clientY - touchStart.clientY;
      touchStart = null;
      if (Math.abs(x) > 42 && Math.abs(x) > Math.abs(y) * 1.35) {
        if (el === $("carousel")) el.addEventListener("click", (click) => { click.preventDefault(); click.stopPropagation(); }, { once:true, capture:true, signal:AbortSignal.timeout(350) });
        stepProduct(Math.sign(x) * (language === "fa" ? 1 : -1));
      }
    }, { passive:true });
  }
}