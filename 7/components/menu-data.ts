export type MenuItem = {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  price: number; // toman
  image: string;
  tags: string[];
  accent: string; // tailwind gradient
};

export const MENU: MenuItem[] = [
  {
    id: "vanilla",
    name: "وانیلی",
    nameEn: "Vanilla",
    description:
      "بستنی کرمی وانیلی با دانه‌های وانیل طبیعی ماداگاسکار، نرم و خامه‌ای.",
    price: 38000,
    image: "/images/vanilla.png",
    tags: ["کلاسیک", "بدون رنگ"],
    accent: "from-amber-50 to-cream-200",
  },
  {
    id: "chocolate",
    name: "شکلاتی",
    nameEn: "Chocolate",
    description:
      "بستنی شکلاتی غنی با کاکائوی بلژیکی ۷۰٪ و سس شکلات تیره سرد.",
    price: 42000,
    image: "/images/chocolate.png",
    tags: ["پرطرفدار", "خامه‌ای"],
    accent: "from-amber-100 to-amber-300",
  },
  {
    id: "pistachio",
    name: "پسته‌ای",
    nameEn: "Pistachio",
    description:
      "بستنی پسته‌ای با پسته خام خرد شده کرمان، طعمی اصیل و خنکای فاخر.",
    price: 52000,
    image: "/images/pistachio.png",
    tags: ["نفیس", "پسته کرمان"],
    accent: "from-emerald-100 to-emerald-300",
  },
  {
    id: "strawberry",
    name: "توت‌فرنگی",
    nameEn: "Strawberry",
    description:
      "بستنی توت‌فرنگی با تکه‌های توت‌فرنگی تازه و رنگ طبیعی، شاد و خنک.",
    price: 40000,
    image: "/images/strawberry.png",
    tags: ["میوه‌ای", "فصل تابستان"],
    accent: "from-pink-100 to-pink-300",
  },
  {
    id: "coffee",
    name: "قهوه",
    nameEn: "Coffee",
    description:
      "بستنی قهوه با اسپرسوی تازه دم و دانه‌های قهوه کاسانی، تلخ و شیرین.",
    price: 44000,
    image: "/images/coffee.png",
    tags: ["کافئین‌دار", "بالسا"],
    accent: "from-amber-200 to-amber-400",
  },
  {
    id: "banana",
    name: "موز",
    nameEn: "Banana",
    description:
      "بستنی موز با موز تازه و رگه‌های کارامل، خامه‌ای و سرشار از طعم.",
    price: 39000,
    image: "/images/banana.png",
    tags: ["موز", "کارامل"],
    accent: "from-yellow-100 to-yellow-300",
  },
];

export const formatPrice = (toman: number) =>
  new Intl.NumberFormat("fa-IR").format(toman);
