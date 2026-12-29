import { vocamateConfig } from "../data/vocamate";

export function HeroSection() {
  const { hero, images } = vocamateConfig;
  return (
    <section id="top" className="overflow-hidden bg-voca-cream pb-16 pt-10 md:pb-20 md:pt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <p className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-black tracking-wide text-voca-mint shadow-sm">{hero.tagline}</p>
          <h1 className="mt-5 whitespace-nowrap text-[3.15rem] font-black leading-[1.08] tracking-tight text-voca-navy sm:text-[4.15rem] md:text-[5rem] xl:text-[5.75rem]">
            {hero.headline}<br />
            <span className="relative inline-block bg-gradient-to-r from-[#075A9F] via-[#0A519F] to-[#20268A] bg-clip-text text-transparent">
              {hero.headlineAccent}
              <img src="/assets/hero-underline.png" alt="" aria-hidden="true" className="absolute -bottom-[35px] left-1/2 h-[50px] w-[500px] max-w-full -translate-x-1/2 " />

            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-voca-navy-soft/80 md:text-lg">{hero.subheadline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#preorder-form" className="rounded-full bg-voca-amber px-6 py-4 font-black text-voca-navy shadow-lg shadow-amber-200 hover:-translate-y-0.5 hover:bg-voca-amber-hover">Giữ suất 0đ →</a>
            <a href="#solution" className="rounded-full border border-voca-navy/15 bg-white px-6 py-4 font-black text-voca-navy hover:border-voca-mint">Xem cách học</a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-voca-navy-soft/70">
            <img src="/assets/hero-security-tick.png" alt="" aria-hidden="true" className="size-9 shrink-0 object-contain" />
            <span>{hero.note}</span>
          </p>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative mx-auto aspect-[1.12] w-full max-w-[600px]" aria-label="Máy VocaMate AI với thẻ học tiếng Anh">
            <div className="absolute bottom-[5%] left-[1%] h-[66%] w-[98%] rounded-[48%_52%_45%_55%] bg-voca-amber/35" aria-hidden="true"></div>
            <svg viewBox="0 0 600 536" className="absolute inset-0 z-[15] h-full w-full" fill="none" aria-hidden="true">
              <path d="M122 418 C96 370 112 304 168 270" stroke="#F5B82E" strokeWidth="7" strokeLinecap="round" strokeDasharray="12 13" />
              <path d="M166 270 C210 236 250 220 300 205" stroke="#F5B82E" strokeWidth="7" strokeLinecap="round" strokeDasharray="12 13" />
              <path d="M454 138 C492 166 512 210 484 242 C462 268 424 278 382 286" stroke="#F5B82E" strokeWidth="7" strokeLinecap="round" strokeDasharray="12 13" />
            </svg>

            <img src="/assets/hero-purple-rays.png" alt="" aria-hidden="true" className="absolute left-[10%] top-[3%] z-30 w-[30%] rotate-45 object-contain" />
            <img src="/assets/hero-yellow-star.png" alt="" aria-hidden="true" className="absolute left-[13%] top-[3%] z-10 w-[9%] object-contain" />
            <img src="/assets/hero-purple-star.png" alt="" aria-hidden="true" className="absolute right-[5%] bottom-[7%] z-10 w-[13%] object-contain" />
            <img src="/assets/hero-dog-speech-left.png" alt="" aria-hidden="true" className="absolute left-[12%] top-[25%] z-30 w-[30%] -rotate-6 object-contain" />

            <div className="absolute bottom-[2%] left-[50%] z-20 h-[86%] w-[78%] -translate-x-1/2">
              <img src={images.hero} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = images.fallback; }} alt="VocaMate AI - máy đọc thẻ gấu kem học tiếng Anh" className="h-full w-full object-contain" />
            </div>

            <img src="/assets/hero-apple-card.png" alt="" aria-hidden="true" className="absolute right-[3%] top-[11%] z-30 w-[24%] -rotate-[1deg] object-contain" />
            <img src="/assets/hero-car-card.png" alt="" aria-hidden="true" className="absolute bottom-[2%] left-[0%] z-30 w-[26%] object-contain" />
            <img src="/assets/hero-sound-waves.png" alt="" aria-hidden="true" className="absolute bottom-[22%] right-[1%] z-30 w-[23%] object-contain" />
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 grid max-w-7xl gap-3 px-6 md:grid-cols-3 lg:px-10">
            {hero.benefits.map((item, index) => (
              <div key={item.title} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-[0_10px_30px_rgba(20,36,71,.08)]">
                <img
                  src={index === 0 ? "/assets/benefit-no-screen.png" : index === 1 ? "/assets/benefit-ai-mic.png" : "/assets/benefit-cards.png"}
                  alt=""
                  aria-hidden="true"
                  className="size-14 shrink-0 rounded-full object-contain"
                />
                <div>
                  <h3 className="font-black text-voca-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-voca-navy-soft/70">{item.text}</p>
                </div>
              </div>
            ))}
      </div>
    </section>
  );
}
