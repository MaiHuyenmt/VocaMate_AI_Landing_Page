import { formatCurrency, vocamateConfig, type PackageId } from "../data/vocamate";

interface Props {
  selectedPackage: PackageId;
  leadCount: number;
  onSelect: (id: PackageId) => void;
}

export function PricingSection({ selectedPackage, leadCount, onSelect }: Props) {
  const { pricing } = vocamateConfig;
  const progress = Math.min(100, Math.round((leadCount / pricing.target) * 100));
  return (
    <section id="pricing" className="bg-voca-navy py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black md:text-4xl">{pricing.title}</h2>
          <p className="mt-4 text-slate-300">{pricing.description}</p>
        </div>
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col justify-between gap-1 text-sm sm:flex-row"><b>{leadCount} phụ huynh đã đăng ký</b><span>Mục tiêu: {pricing.target} suất</span></div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-voca-amber to-voca-ai-purple transition-all" style={{ width: `${progress}%` }} /></div>
        </div>
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 pt-6 pr-3 sm:grid-cols-2 sm:pr-4 lg:grid-cols-4">
          {pricing.packages.map((pkg) => (
            <article key={pkg.id} className={`relative flex h-full flex-col overflow-visible rounded-3xl p-6 text-voca-navy ${selectedPackage === pkg.id ? "ring-4 ring-voca-amber" : ""} ${pkg.featured ? "bg-voca-cream" : "bg-white"}`}>
              {pkg.featured && (
                <img
                  src="/assets/best-value-sticker.webp"
                  alt="Best Value"
                  className="pointer-events-none absolute -right-2 -top-3.5 z-20 h-14 w-14 rotate-[8deg] select-none object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.22)] sm:-right-3 sm:-top-4 sm:h-16 sm:w-16 sm:rotate-12 lg:-right-5 lg:-top-5 lg:h-20 lg:w-20"
                />
              )}
              <p className="text-xs font-black uppercase text-voca-mint">Giảm {pkg.discount}%</p>
              <h3 className="mt-1 min-h-12 pr-8 text-xl leading-tight font-black">{pkg.name}</h3>
              <div className="mt-1 min-h-10"><strong className="text-2xl text-voca-mint">{formatCurrency(pkg.price)}</strong><del className="ml-2 text-sm text-slate-400">{formatCurrency(pkg.originalPrice)}</del></div>
              <p className="mt-2 min-h-8 text-xs font-bold text-slate-500">{pkg.quantity}</p>
              <ul className="mt-5 flex-1 space-y-2">{pkg.benefits.map((benefit) => <li key={benefit} className="text-sm text-slate-600">✓ {benefit}</li>)}</ul>
              <button onClick={() => onSelect(pkg.id)} className={`mt-auto min-h-12 rounded-full px-4 py-3 font-black ${selectedPackage === pkg.id ? "bg-voca-amber text-voca-navy" : "bg-voca-cream text-voca-navy"}`}>{selectedPackage === pkg.id ? "Đã chọn gói" : "Chọn gói này"}</button>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-3 rounded-3xl border border-white/10 p-6 sm:grid-cols-2">
          {pricing.policy.map((item) => <p key={item} className="text-sm text-slate-300">✓ <b className="text-white">{item}</b></p>)}
        </div>
      </div>
    </section>
  );
}
