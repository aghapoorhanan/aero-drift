"use strict";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(pointer:fine)");
const entranceEase = "cubic-bezier(.16,.76,.22,1)";

function play(element, frames, options) {
  if (reducedMotion.matches) return Promise.resolve();
  return element.animate(frames, options).finished.catch(() => {});
}

function setHeroTitle(product) {
  const title = $("hero-title");
  title.setAttribute("aria-label", product.name);
  title.replaceChildren(...Array.from(product.name.toUpperCase(), (letter) => {
    const span = document.createElement("span");
    span.textContent = letter === " " ? "\u00a0" : letter;
    if (letter === " ") span.className = "word-gap";
    span.setAttribute("aria-hidden", "true");
    return span;
  }));
}

function animateTitle(incoming, sign = 1) {
  const frames = [{ opacity:0, translate:`${sign * 15}px ${incoming ? 25 : -19}px`, rotate:`${sign * 5}deg` }, { opacity:1, translate:"0 0", rotate:"0deg" }];
  return Promise.all(Array.from($("hero-title").children, (letter, index) => play(letter, incoming ? frames : frames.toReversed(), {
    delay:index * (incoming ? 23 : 8), duration:incoming ? 495 : 250, easing:entranceEase, fill:"both"
  })));
}

function animateProduct(incoming, sign, initial = false) {
  const from = initial ? "0 -105px" : `${sign * (incoming ? 115 : -108)}px ${incoming ? -15 : 12}px`;
  const shoe = [{ opacity:0, translate:from, rotate:`${sign * (incoming ? 9 : -8)}deg`, scale:".94" }, { opacity:1, translate:"0 0", rotate:"0deg", scale:"1" }];
  const info = [{ opacity:0, translate:`${sign * 22}px 0` }, { opacity:1, translate:"0 0" }];
  const shade = [{ opacity:0, scale:".66" }, { opacity:1, scale:"1" }];
  const duration = incoming ? 820 : 380;
  const options = { duration, easing:entranceEase, fill:"both" };
  return Promise.all([
    animateTitle(incoming, sign),
    play($("shoe-motion"), incoming ? shoe : shoe.toReversed(), options),
    play(document.querySelector(".info"), incoming ? info : info.toReversed(), { ...options, duration:incoming ? 490 : 315 }),
    play(document.querySelector(".shadow-depth"), incoming ? shade : shade.toReversed(), options)
  ]);
}

function resetProductAnimations() {
  [$("shoe-motion"), ...$("hero-title").children, document.querySelector(".info"), document.querySelector(".shadow-depth")]
    .forEach((el) => el.getAnimations().filter((animation) => animation.animationName !== "fade-up").forEach((animation) => animation.cancel()));
}

function setupParallax() {
  const stage = $("showcase");
  let frame = 0;
  let x = 0, y = 0, nextX = 0, nextY = 0;
  function draw() {
    x += (nextX - x) * .15;
    y += (nextY - y) * .15;
    stage.style.setProperty("--px", x.toFixed(3));
    stage.style.setProperty("--py", y.toFixed(3));
    frame = Math.abs(nextX - x) + Math.abs(nextY - y) > .003 ? requestAnimationFrame(draw) : 0;
  }
  stage.addEventListener("pointermove", (event) => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    nextX = (event.clientX - rect.left) / rect.width * 2 - 1;
    nextY = (event.clientY - rect.top) / rect.height * 2 - 1;
    frame ||= requestAnimationFrame(draw);
  });
  function reset() {
    nextX = nextY = 0;
    if (reducedMotion.matches || !finePointer.matches) {
      cancelAnimationFrame(frame);
      frame = x = y = 0;
      stage.style.removeProperty("--px");
      stage.style.removeProperty("--py");
    } else frame ||= requestAnimationFrame(draw);
  }
  stage.addEventListener("pointerleave", reset);
  reducedMotion.addEventListener("change", reset);
  finePointer.addEventListener("change", reset);
}

function flyToBag() {
  if (reducedMotion.matches) return Promise.resolve();
  const from = $("hero-shoe").getBoundingClientRect();
  const target = $("bag-open").getBoundingClientRect();
  const clone = $("hero-shoe").cloneNode();
  clone.removeAttribute("id");
  clone.alt = "";
  clone.className = "fly-shoe";
  Object.assign(clone.style, { left:from.left + "px", top:from.top + "px", width:from.width + "px", height:from.height + "px" });
  document.body.append(clone);
  const x = target.left + target.width / 2 - from.left - from.width / 2;
  const y = target.top + target.height / 2 - from.top - from.height / 2;
  const points = Array.from({ length:13 }, (_, index) => {
    const s = index / 12;
    return {
      transform:`translate(${s * x}px,${s * y - Math.sin(Math.PI * s) * 114}px) scale(${1 - .93 * s}) rotate(${s * (x < 0 ? -18 : 18)}deg)`,
      opacity:s < .8 ? 1 : (1 - s) * 5
    };
  });
  return play(clone, points, { duration:950, easing:"cubic-bezier(.45,.05,.22,1)" }).finally(() => clone.remove());
}