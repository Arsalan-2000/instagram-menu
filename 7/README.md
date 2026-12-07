# بستنی‌فروشی کریستال

سایت منوی بستنی‌فروشی با بک‌گراند متحرک کریستال‌های برف، ریسپانسیو و موبایل‌فرندلی.

[پیش‌نمایش زنده](https://ice-cream-crystal-y8cn.zai-ai.site)

## ویژگی‌ها

- بک‌گراند چندلایه: اورورا + ۳ لایه پارالاکس کریستال برف + ذرات نورانی
- با اسکرول کردن، کریستال‌ها سریع‌تر می‌چرخن (تا ۸ برابر)
- ۶ طعم بستنی با تصاویر تولیدشده با AI
- طراحی شیشه‌ای (glassmorphism)، RTL، فونت Vazirmatn
- کاملاً موبایل‌فرندلی

## تکنولوژی

- Next.js 16 (App Router, standalone output)
- React 19
- TypeScript
- Tailwind CSS

## اجرای محلی

```bash
npm install
npm run dev
```

سپس به `http://localhost:3000` برو.

## بیلد پروداکشن

```bash
npm run build
npm start
```

## ساختار پروژه

```
.
├── app/
│   ├── globals.css       # استایل‌ها + انیمیشن‌های کریستال و اورورا
│   ├── layout.tsx        # layout اصلی + متادیتا
│   └── page.tsx          # صفحه اصلی (هیرو، منو، درباره، تماس)
├── components/
│   ├── SnowBackground.tsx  # کامپوننت بک‌گراند متحرک
│   └── menu-data.ts        # داده‌های منو
├── public/images/         # تصاویر بستنی‌ها
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## لایسنس

MIT
