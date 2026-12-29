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
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.packages.map((pkg) => (
            <article key={pkg.id} className={`relative flex h-full flex-col overflow-visible rounded-3xl p-6 text-voca-navy ${selectedPackage === pkg.id ? "ring-4 ring-voca-amber" : ""} ${pkg.featured ? "bg-voca-cream" : "bg-white"}`}>
              {pkg.featured && (
                <img
                  src="/assets/best-value-sticker.webp"
                  alt="Best Value"
                  className="pointer-events-none absolute -right-4 -top-4 z-20 h-20 w-20 select-none object-contain sm:-right-5 sm:-top-5 sm:h-24 sm:w-24"
                />
              )}
              <p className="text-xs font-black uppercase text-voca-mint">Giảm {pkg.discount}%</p>
              <h3 className="mt-2 min-h-14 pr-8 text-xl leading-snug font-black">{pkg.name}</h3>
              <div className="mt-4 min-h-12"><strong className="text-2xl text-voca-mint">{formatCurrency(pkg.price)}</strong><del className="ml-2 text-sm text-slate-400">{formatCurrency(pkg.originalPrice)}</del></div>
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
