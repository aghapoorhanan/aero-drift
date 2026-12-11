"use strict";

const messages = {
  en: {
    skip:"Skip to product", collection:"Running collection", membership:"Membership", memberPoints:"Member points", gold:"Gold membership",
    sneakers:"Sneakers", running:"Running", sole:"Plushfoam sole", knit:"Breathable knit", laces:"Recycled laces",
    selectModel:"Select model", previous:"Previous model", next:"Next model", fresh:"New", about:"About the model",
    shipping:"Free shipping", shippingPending:"Toward free shipping", shippingReady:"Free shipping unlocked", purchase:"Purchase",
    sizeGuide:"Size guide", sizeSelected:"EU {size}", chooseSize:"Select a shoe size from the table.", sizeRequired:"Select a size before adding this shoe to your bag.",
    foot:"Foot length (cm)", confirmSize:"Confirm size", sizeConfirmed:"Size selected", add:"Add to bag", added:"Added to your bag",
    bag:"Shopping bag", wishlist:"Wishlist", wishlistEmpty:"Your wishlist is empty.", bagEmpty:"Your bag is empty.", close:"Close",
    subtotal:"Subtotal", demo:"This is a demo store.", remove:"Remove", increase:"Increase quantity", decrease:"Decrease quantity",
    save:"Save to wishlist", unsave:"Remove from wishlist", saved:"Saved to your wishlist", removed:"Removed from your wishlist",
    controls:"Scroll or use arrow keys", title:"AERO DRIFT | Running Sneaker Collection",
    seo:"Explore the fictional AERO DRIFT running sneaker collection in 12 original colorways.",
    language:"تغییر زبان به فارسی", photo:"{name} in {color}", openModel:"View {name}",
    imageError:"The product image could not be loaded."
  },
  fa: {
    skip:"رفتن به محصول", collection:"مجموعهٔ دویدن", membership:"عضویت", memberPoints:"امتیاز عضویت", gold:"عضویت طلایی",
    sneakers:"کفش ورزشی", running:"دویدن", sole:"زیرهٔ پلِش‌فوم", knit:"بافت تنفس‌پذیر", laces:"بند بازیافتی",
    selectModel:"انتخاب مدل", previous:"مدل قبلی", next:"مدل بعدی", fresh:"جدید", about:"دربارهٔ مدل",
    shipping:"ارسال رایگان", shippingPending:"تا ارسال رایگان", shippingReady:"ارسال رایگان فعال شد", purchase:"خرید",
    sizeGuide:"راهنمای سایز", sizeSelected:"سایز {size} اروپا", chooseSize:"سایز کفش خود را از جدول انتخاب کنید.", sizeRequired:"پیش از افزودن کفش به سبد، سایز را انتخاب کنید.",
    foot:"طول پا (سانتی‌متر)", confirmSize:"تأیید سایز", sizeConfirmed:"سایز انتخاب شد", add:"افزودن به سبد", added:"به سبد اضافه شد",
    bag:"سبد خرید", wishlist:"علاقه‌مندی‌ها", wishlistEmpty:"فهرست علاقه‌مندی‌های شما خالی است.", bagEmpty:"سبد خرید شما خالی است.", close:"بستن",
    subtotal:"جمع سبد", demo:"این فروشگاه نمایشی است.", remove:"حذف", increase:"افزایش تعداد", decrease:"کاهش تعداد",
    save:"افزودن به علاقه‌مندی‌ها", unsave:"حذف از علاقه‌مندی‌ها", saved:"به علاقه‌مندی‌ها اضافه شد", removed:"از علاقه‌مندی‌ها حذف شد",
    controls:"اسکرول یا کلیدهای جهت‌نما", title:"AERO DRIFT | مجموعه کفش‌های دویدن",
    seo:"مجموعهٔ خیالی کفش‌های دویدن AERO DRIFT را در ۱۲ رنگ اختصاصی کشف کنید.",
    language:"Switch to English", photo:"{name}، رنگ {color}", openModel:"مشاهدهٔ {name}",
    imageError:"تصویر محصول بارگیری نشد."
  }
};

const storage = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem("aero-drift:" + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("aero-drift:" + key, JSON.stringify(value)); }
    catch { /* The current session remains usable when storage is disabled. */ }
  }
};

let language = storage.get("language", "fa") === "en" ? "en" : "fa";
const $ = (id) => document.getElementById(id);
const t = (key, values = {}) => messages[language][key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
const formatter = (options = {}) => new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US", options);
const number = (value) => formatter().format(value);
const modelNumber = (value) => formatter({ minimumIntegerDigits:2, useGrouping:false }).format(value);
const money = (value) => formatter({ style:"currency", currency:"USD", currencyDisplay:"narrowSymbol", maximumFractionDigits:0 }).format(value);
const photo = (product) => t("photo", { name:product.name, color:product.colorway[language] });
const svg = (name) => `<svg aria-hidden="true"><use href="#glyph-${name}"/></svg>`;

function setLanguage(next) {
  language = next;
  storage.set("language", language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("[data-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.label)));
  $("language").setAttribute("aria-label", t("language"));
  document.title = t("title");
  const metadata = {
    'meta[name="description"]':t("seo"), 'meta[property="og:title"]':t("title"),
    'meta[property="og:description"]':t("seo"), 'meta[property="og:locale"]':next === "fa" ? "fa_IR" : "en_US",
    'meta[property="og:locale:alternate"]':next === "fa" ? "en_US" : "fa_IR",
    'meta[property="og:image:alt"]':photo(collection[defaultIndex]), 'meta[name="twitter:title"]':t("title"),
    'meta[name="twitter:description"]':t("seo"), 'meta[name="twitter:image:alt"]':photo(collection[defaultIndex])
  };
  Object.entries(metadata).forEach(([selector, content]) => document.querySelector(selector).content = content);
}