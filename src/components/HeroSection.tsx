import { vocamateConfig } from "../data/vocamate";

export function HeroSection() {
  const { hero, images } = vocamateConfig;
  return (
    <section id="top" className="overflow-hidden bg-[#FFFDF9] py-10 md:py-14 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="inline-flex rounded-full bg-[#EAF7F4] px-4 py-2 text-xs font-black tracking-wide text-[#246F67]">{hero.tagline}</p>
          <h1 className="mt-5 text-4xl font-black leading-[1.12] tracking-tight text-[#1F2937] md:text-[3rem] lg:text-[2.9rem] xl:text-[3.1rem]">{hero.headline}</h1>
          <p className="mt-5 text-base leading-7 text-slate-600 md:text-lg">{hero.subheadline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#preorder-form" className="rounded-2xl bg-[#E66B50] px-6 py-4 font-bold text-white shadow-lg shadow-orange-200 hover:-translate-y-0.5">Đặt trước ưu đãi tới 30% →</a>
            <a href="#solution" className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-[#1F2937] hover:border-[#2E8F83]">Xem cách máy hoạt động</a>
          </div>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
            {hero.benefits.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
                <span className="grid size-8 place-items-center rounded-xl bg-[#FFF0EB] font-black text-[#E66B50]">{index + 1}</span>
                <h3 className="mt-2 font-bold text-[#1F2937]">{item.title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[540px] lg:max-w-[600px]">
            <img src={images.hero} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = images.fallback; }} alt="VocaMate AI - máy đọc thẻ học tiếng Anh" className="aspect-square w-full rounded-3xl object-contain shadow-[0_20px_55px_rgba(60,40,20,.14)]" />
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-2 text-xs font-black text-[#246F67] shadow-md">Đèn báo 3 màu AI</span>
            <span className="absolute bottom-3 right-3 rounded-full bg-[#1F2937]/95 px-3 py-2 text-xs font-black text-white shadow-md">124 × 92 mm</span>
          </div>
        </div>
      </div>
    </section>
  );
}
