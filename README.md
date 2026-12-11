# AERO DRIFT

[Live site](https://aghapoorhanan.github.io/aero-drift/)

فروشگاه نمایشی دوزبانهٔ کفش دویدن برای نمونه‌کار KOODING. مجموعه شامل ۱۲ مدل خیالی است و قیمت هر مدل ۱۴۰ دلار است. فارسی و راست‌به‌چپ در اولین بازدید فعال‌اند.

## اجرا

در پوشهٔ پروژه، `index.html` را در مرورگر باز کنید. برای آزمون از طریق HTTP، فرمان زیر را از همان پوشه اجرا کنید.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

[پیش‌نمایش محلی](http://127.0.0.1:8000/)

فلش‌ها، بندانگشتی‌ها، کلیدهای جهت‌نما، چرخ ماوس در دسکتاپ و سوایپ افقی در موبایل مدل را تغییر می‌دهند. کلیدهای `X`، `Y` و `B` به ترتیب راهنمای سایز، علاقه‌مندی و افزودن به سبد را کنترل می‌کنند. انتخاب سایز را در راهنما تأیید کنید و سپس محصول را به سبد اضافه کنید. زبان، سبد و علاقه‌مندی‌ها در مرورگر ذخیره می‌شوند.

نوار ارسال با اعتبار نمایشی ۱۳۲ دلار از آستانهٔ ۱۵۰ دلار آغاز می‌شود. مبلغ زیرجمع فقط از اقلام سبد محاسبه می‌شود. اطلاعات محصول، امتیاز عضویت و جدول تبدیل سایز بخشی از فروشگاه خیالی‌اند.

## انتشار در GitHub Pages

1. محتوای این پوشه را در ریشهٔ مخزن GitHub قرار دهید و آن را به شاخهٔ اصلی ارسال کنید.
2. در **Settings → Pages**، گزینهٔ **Deploy from a branch**، شاخهٔ اصلی و پوشهٔ `/ (root)` را انتخاب کنید.
3. پس از تعیین نشانی نهایی، مقدارهای Open Graph و Twitter مربوط به تصویر را به نشانی مطلق همان تصویر تبدیل کنید و `canonical` را در `index.html` قرار دهید.

فروشگاه با HTML، CSS و JavaScript اجرا می‌شود. سرویس‌های پرداخت، سفارش و حساب کاربری در این نمونهٔ استاتیک وجود ندارند. برای فونت‌ها، فایل‌های مجوز OFL در `assets/fonts` قرار دارند.

## تصاویر

عکس‌ها با ابزار داخلی ImageGen تولید شدند. هر ۱۲ تصویر منبع با کانال شفافیت و ابعاد ۱۷۷۴×۸۸۷ تولید شد. نسخه‌های WebP نهایی روی بوم ۲۰۴۸×۱۱۵۲ آماده و با نسخه‌های ۱۲۸۰×۷۲۰ و ۸۰۰×۴۵۰ و بندانگشتی‌های ۲۸۸×۱۶۲ همراه شدند. تصویر اشتراک‌گذاری از تصویر Ember و عناصر هویت بصری پروژه ترکیب شده است. لوگو، آیکون‌ها و favicon به‌صورت SVG برای پروژه طراحی شده‌اند.

### ImageGen prompt set

Every model used the following shared prompt with the corresponding material and details from the table.

> Product-mockup for fictional AERO DRIFT luxury running collection. Create one original, photorealistic studio photograph on REAL transparent background with alpha, 2048px or greater wide landscape canvas. One isolated full running sneaker only, prominent wide three-quarter lateral view with heel at upper left and toe pointing lower right, 14 degree downhill diagonal, camera 12 degrees above sole for a glimpse of laces. Entire object in frame with narrow clear margins, shoe fills 88% of width. Consistent design family: long athletic silhouette, highly detailed open-weave technical knit and flat laces, sculpted dramatically thick cream wave foam sole with layered contour fluting and tiny dark rubber lugs, angled blade-like ribbed lateral support and bonded toe. Main material [material]; specific details [details]. Palette should read at a glance. Natural soft directional studio key from upper left and subtle rim highlight. Premium realistic tonal texture. No visible text, no known brand motifs, no watermark, no pedestal, no floor, no shadow outside object, no props, no second shoe.

| Model | Material | Details |
| --- | --- | --- |
| Aero Drift | Ember salmon #EC8961 with deep paprika and pale peach | swept copper support frame and charcoal traction |
| Polar Glide | Glacier blue-gray #9AA8BD with ice white | frosted silver overlays |
| Wave Shift | Aqua blue #7DB4D6 with lighter mist cyan | translucent teal heel detail |
| Moss Trail | Olive tan #BFAF78 with darker sage | earth-toned textured traction |
| Volt Surge | Charcoal #2B2D2A with electric acid lime accents | bright lime eyelets and sole inserts |
| Dune Pacer | Sandstone #D2A47A with light desert beige | caramel textured overlays |
| Reef Dash | Coral #E9705F with warmer vermilion and cream | red-orange side ribs |
| Bloom Rise | Rose #E99CB1 with lighter blush pink | rose-toned woven overlays |
| Ruby Pulse | Burgundy #B5586B with wine red | deep maroon heel support |
| Lilac Float | Lavender #AA97DD with soft lilac | violet translucent sole detail |
| Dusk Racer | Navy #22305E with slate blue | indigo heel support and ice-gray sole |
| Mono Flux | Panda gray #A9A9A9 with high contrast black and off white | black lateral reinforcement |