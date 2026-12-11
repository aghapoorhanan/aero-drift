"use strict";

const collection = [
  ["Polar Glide", "Glacier", "یخچالی", "#9AA8BD", "#abc7e9", "#3d516d", "Frosted silver overlays cradle a blue-gray knit upper. A soft ride for cool morning miles.", "لایه‌های نقره‌ای دور رویهٔ آبی‌خاکستری را می‌گیرند. زیرهٔ نرم برای دویدن در صبح‌های خنک."],
  ["Wave Shift", "Aqua", "آبی آکوا", "#7DB4D6", "#9de2f4", "#245d70", "Mist-blue knit and a translucent heel accent bring a coastal palette to your daily run.", "بافت آبی مه‌آلود و قطعهٔ شفاف پاشنه، رنگ‌های ساحل را به دویدن روزانه می‌آورند."],
  ["Moss Trail", "Olive", "زیتونی", "#BFAF78", "#d9d28e", "#575438", "Sage overlays and earth-toned tread pair with an airy upper for park paths and easy miles.", "لایه‌های سبز مریم‌گلی و آج خاکی با رویهٔ سبک برای مسیرهای پارک و دویدن آرام ترکیب شده‌اند."],
  ["Volt Surge", "Volt", "ولت", "#2B2D2A", "#dcf683", "#4e5828", "Acid-lime eyelets and bright rubber inserts cut through a charcoal upper for a sharp, high-contrast finish.", "روزنه‌های بند سبز فسفری و قطعات لاستیکی روشن، رویهٔ زغالی را برجسته می‌کنند."],
  ["Dune Pacer", "Sandstone", "ماسه‌سنگی", "#D2A47A", "#f0c396", "#78523b", "Caramel overlays meet breathable sand-colored knit over a sculpted, cushioned sole.", "لایه‌های کاراملی و بافت تنفس‌پذیر ماسه‌ای روی زیرهٔ فرم‌دار و نرم قرار گرفته‌اند."],
  ["Aero Drift", "Ember", "امبر", "#EC8961", "#f69a70", "#79452f", "A copper support frame wraps breathable knit above a sculpted foam sole. Built for daily miles and tempo runs.", "قاب مسی دور بافت تنفس‌پذیر را می‌گیرد و روی زیرهٔ فومی موج‌دار می‌نشیند. برای دویدن روزانه و تمرین سرعتی."],
  ["Reef Dash", "Coral", "مرجانی", "#E9705F", "#ffae98", "#813e38", "Vermilion side ribs frame a coral upper, finished with a cream sole and dark rubber tread.", "باله‌های قرمز رویهٔ مرجانی را قاب می‌گیرند. زیرهٔ کرم و آج تیره ترکیب را کامل می‌کنند."],
  ["Bloom Rise", "Rose", "رز", "#E99CB1", "#ffbfd0", "#754557", "Blush knit with woven rose overlays and a soft rocker sole for an easy heel-to-toe roll.", "بافت صورتی با لایه‌های رز و زیرهٔ منحنی، حرکت نرم پا از پاشنه تا پنجه را ممکن می‌کند."],
  ["Ruby Pulse", "Burgundy", "زرشکی", "#B5586B", "#f9a4b7", "#6b3446", "Deep wine heel support and burgundy knit give this colorway its layered red tones.", "نگهدارندهٔ شرابی پاشنه و بافت زرشکی، لایه‌های قرمز تیرهٔ این مدل را شکل می‌دهند."],
  ["Lilac Float", "Lavender", "اسطوخودوسی", "#AA97DD", "#d6bbff", "#554472", "Lavender mesh and a translucent violet insert sit above the collection’s signature ridged foam.", "توری اسطوخودوسی و قطعهٔ بنفش شفاف، روی فوم شیاردار شاخص مجموعه قرار می‌گیرند."],
  ["Dusk Racer", "Navy", "سرمه‌ای", "#22305E", "#b4c7ff", "#344671", "Slate-blue mesh meets indigo support and an ice-gray sole in the collection’s deepest blue.", "توری آبی‌سنگی، نگهدارندهٔ نیلی و زیرهٔ خاکستری یخی، تیره‌ترین آبی مجموعه را می‌سازند."],
  ["Mono Flux", "Panda", "پاندا", "#A9A9A9", "#e0e0df", "#525457", "Black reinforcement, soft gray knit and an off-white sole give the running silhouette a graphic finish.", "تقویت‌کنندهٔ سیاه، بافت خاکستری و زیرهٔ سفیدِ گرم، فرم کفش را با کنتراست برجسته می‌کنند."]
].map(([name, en, fa, color, accent, light, descriptionEN, descriptionFA], index) => {
  const slug = name.toLowerCase().replaceAll(" ", "-");
  return {
    id: index + 1, name, slug, color, accent, light, price: 140,
    colorway: { en, fa }, description: { en: descriptionEN, fa: descriptionFA },
    full: `./assets/images/products/${slug}.webp`,
    small: `./assets/images/products/${slug}-800.webp`,
    display: `./assets/images/products/${slug}-1280.webp`,
    thumb: `./assets/images/thumbnails/${slug}.webp`,
    fresh: [0, 5, 9].includes(index)
  };
});

const sizes = [
  [36, 4, 3.5, 22.5], [37, 5, 4, 23], [38, 6, 5, 24],
  [39, 6.5, 5.5, 24.5], [40, 7, 6, 25], [41, 8, 7, 26],
  [42, 8.5, 7.5, 26.5], [43, 9.5, 8.5, 27.5],
  [44, 10, 9, 28], [45, 11, 10, 29], [46, 12, 11, 30]
];
const defaultIndex = 5;