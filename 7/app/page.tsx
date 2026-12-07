import SnowBackground from "@/components/SnowBackground";
import { MENU, formatPrice } from "@/components/menu-data";

export default function Home() {
  return (
    <>
      <SnowBackground />

      <main className="layer-content">
        {/* ---------- Top bar ---------- */}
        <header className="px-4 sm:px-8 pt-6 sm:pt-8 max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center">
              <SnowflakeIcon className="w-6 h-6 text-white" />
            </div>
            <div className="leading-tight">
              <div className="text-base sm:text-lg font-bold">کریستال</div>
              <div className="text-[11px] sm:text-xs text-frost-200/80">
                بستنی‌فروشی
              </div>
            </div>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-frost-100/90">
            <a href="#menu" className="hover:text-white transition">منو</a>
            <a href="#about" className="hover:text-white transition">درباره ما</a>
            <a href="#contact" className="hover:text-white transition">تماس</a>
          </nav>
          <a
            href="#menu"
            className="btn-frost rounded-full px-4 py-2 text-xs sm:text-sm font-bold"
          >
            سفارش
          </a>
        </header>

        {/* ---------- Hero ---------- */}
        <section className="px-4 sm:px-8 max-w-6xl mx-auto pt-10 sm:pt-20 pb-8 sm:pb-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 glass-soft rounded-full px-4 py-1.5 text-xs sm:text-sm text-frost-100">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
              باز است · امروز ۱۰ تا ۲۳
            </span>
            <h1 className="mt-5 text-4xl sm:text-6xl md:text-7xl font-extrabold leading-[1.15] title-frost">
              هر قاشق،
              <br />
              یک کریستال خنک
            </h1>
            <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-frost-100/90 leading-7 sm:leading-8 max-w-2xl">
              منوی بستنی کریستال را با چشمانت ببین و با اسکرول کردن، برف‌کریستال‌های
              پس‌زمینه را تندتر بچرخان. هر طعم یک لحظه خنک برای روز‌های گرم.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="btn-frost rounded-full px-6 py-3 text-sm sm:text-base font-bold"
              >
                مشاهده منو
              </a>
              <a
                href="#contact"
                className="glass-soft rounded-full px-6 py-3 text-sm sm:text-base text-white hover:bg-white/10 transition"
              >
                رزرو توری بستنی
              </a>
            </div>

            <div className="mt-8 sm:mt-12 flex items-center gap-6 text-frost-100/80 text-xs sm:text-sm">
              <Stat number="۶+" label="طعم دست‌ساز" />
              <span className="w-px h-8 bg-white/15" />
              <Stat number="٪۱۰۰" label="مواد طبیعی" />
              <span className="w-px h-8 bg-white/15" />
              <Stat number="۵۰۰+" label="مشتری راضی" />
            </div>
          </div>

          {/* Scroll hint */}
          <div className="mt-12 sm:mt-16 flex items-center gap-2 text-frost-200/80 text-xs">
            <span>برای تندتر چرخیدن کریستال‌ها اسکرول کن</span>
            <span className="scroll-hint inline-block">↓</span>
          </div>
        </section>

        {/* ---------- Menu ---------- */}
        <section id="menu" className="px-4 sm:px-8 max-w-6xl mx-auto py-10 sm:py-16">
          <div className="flex items-end justify-between mb-6 sm:mb-10">
            <div>
              <div className="text-xs sm:text-sm text-frost-200/80 mb-2">
                منوی بستنی
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold title-frost">
                طعم‌های خنک روز
              </h2>
            </div>
            <div className="hidden sm:block text-xs text-frost-200/70">
              قیمت‌ها به تومان · همراه قیف وافل
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {MENU.map((item) => (
              <article
                key={item.id}
                className="menu-card glass rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`بستنی ${item.name}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c3a]/60 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 flex flex-wrap gap-1.5 justify-end">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] sm:text-xs px-2.5 py-1 rounded-full glass-soft text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold">{item.name}</h3>
                      <div className="text-[11px] text-frost-200/70 tracking-wide">
                        {item.nameEn}
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="text-base sm:text-lg font-extrabold text-white">
                        {formatPrice(item.price)}
                      </div>
                      <div className="text-[10px] text-frost-200/70">تومان</div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-frost-100/85 leading-6 flex-1">
                    {item.description}
                  </p>
                  <button className="mt-4 btn-frost rounded-full py-2.5 text-sm font-bold">
                    افزودن به سبد
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- About strip ---------- */}
        <section id="about" className="px-4 sm:px-8 max-w-6xl mx-auto py-10 sm:py-16">
          <div className="glass rounded-3xl p-6 sm:p-10 grid sm:grid-cols-3 gap-6">
            <Feature
              icon={<SnowflakeIcon className="w-7 h-7" />}
              title="خنکای کریستالی"
              text="بستنی‌ها در دمای دقیق ۱۸- درجه سانتی‌گراد سرو می‌شوند تا بافت کریستالی نرم آن‌ها حفظ شود."
            />
            <Feature
              icon={<LeafIcon className="w-7 h-7" />}
              title="مواد طبیعی"
              text="شیر تازه روز، خامه محلی و میوه‌های فصل؛ بدون رنگ و اسنس مصنوعی."
            />
            <Feature
              icon={<CupIcon className="w-7 h-7" />}
              title="دست‌ساز روزانه"
              text="هر صبح یک پارت تازه هم زده می‌شود و تا پایان روز در یخچال کریستالی نگهداری می‌شود."
            />
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="px-4 sm:px-8 max-w-6xl mx-auto py-10 sm:py-16">
          <div className="glass rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold title-frost mb-2">
                بیا یه قاشق بزنیم
              </h2>
              <p className="text-sm sm:text-base text-frost-100/85">
                خیابان برف، نبش کریستال، پلاک ۱۲ · تلفن: ۰۲۱-۱۲۳۴۵۶۷۸
              </p>
            </div>
            <a
              href="tel:+982112345678"
              className="btn-frost rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap"
            >
              تماس و رزرو
            </a>
          </div>
        </section>

        {/* ---------- Footer ---------- */}
        <footer className="px-4 sm:px-8 max-w-6xl mx-auto pt-6 pb-10 text-center text-xs text-frost-200/60">
          © ۱۴۰۴ بستنی‌فروشی کریستال · ساخته شده با برف
        </footer>
      </main>
    </>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-xl sm:text-2xl font-extrabold text-white">{number}</div>
      <div className="text-[10px] sm:text-xs text-frost-200/70">{label}</div>
    </div>
  );
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="text-center sm:text-right">
      <div className="mx-auto sm:mx-0 mb-3 w-12 h-12 rounded-2xl glass-soft flex items-center justify-center text-white">
        {icon}
      </div>
      <h3 className="text-base sm:text-lg font-bold mb-1.5">{title}</h3>
      <p className="text-xs sm:text-sm text-frost-100/80 leading-6">{text}</p>
    </div>
  );
}

function SnowflakeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
      <path d="M12 4l-2 2M12 4l2 2M12 20l-2-2M12 20l2-2M4 12l2-2M4 12l2 2M20 12l-2-2M20 12l-2 2" />
    </svg>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19.5 2c-.5 5-2 9-6 12-2.5 1.8-5 1.5-6 .5-1-1-1-2.5-.5-4 .5-1.5 2-2 3-2.5" />
    </svg>
  );
}

function CupIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 4h14l-1.5 13a2 2 0 01-2 1.8H8.5a2 2 0 01-2-1.8L5 4z" />
      <path d="M5 8h14" />
    </svg>
  );
}
