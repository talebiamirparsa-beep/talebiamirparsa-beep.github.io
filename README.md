# SRA — صنایع ریختگری البرز (Static)

نسخهٔ استاتیک و بدون وابستگی به Manus برای استقرار رایگان روی GitHub Pages.

## ویژگی‌ها
- فرانت‌اند React + Vite + Tailwind
- دو زبانه فارسی / عربی (RTL)
- کاتالوگ محصولات، آلیاژها، مقالات، درباره ما، تماس و فرم استعلام
- فرم استعلام بدون بک‌اند: با باز کردن ایمیل کاربر (mailto) جزئیات را از دست نمی‌دهد
- تصاویر محلی در `client/public/images`

## توسعه محلی
```bash
pnpm install   # یا npm install / yarn
pnpm dev       # http://localhost:5173
```

## ساخت برای پروداکشن
```bash
pnpm build
```
خروجی در پوشه `dist/` آمادهٔ آپلود است.

## استقرار روی GitHub Pages (رایگان)
۱. ریپوی جدید در GitHub بسازید و کد را push کنید.
۲. Settings → Pages → Source: GitHub Actions یا Deploy from a branch.
۳. دامنهٔ خود را در Custom domain اضافه کنید و DNS را تنظیم کنید (CNAME).
۴. برای SPA، بعد از build فایل `dist/index.html` را به `dist/404.html` کپی کنید تا مسیرهای عمیق کار کنند.

جزئیات مرحله‌به‌مرحله در پیام بعدی آمده است.
