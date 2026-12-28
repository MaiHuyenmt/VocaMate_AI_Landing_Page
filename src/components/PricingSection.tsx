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
    <section id="pricing" className="bg-[#1F2937] py-20 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black md:text-4xl">{pricing.title}</h2>
          <p className="mt-4 text-slate-300">{pricing.description}</p>
        </div>
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex justify-between text-sm"><b>{leadCount} phụ huynh đã đăng ký</b><span>Mục tiêu: {pricing.target} suất</span></div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gradient-to-r from-[#FFD166] to-[#E66B50] transition-all" style={{ width: `${progress}%` }} /></div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {pricing.packages.map((pkg) => (
            <article key={pkg.id} className={`flex flex-col rounded-3xl p-6 text-[#1F2937] ${selectedPackage === pkg.id ? "ring-4 ring-[#FFD166]" : ""} ${pkg.featured ? "bg-[#FFF2E8]" : "bg-white"}`}>
              {pkg.featured && <span className="mb-3 w-fit rounded-full bg-[#E66B50] px-3 py-1 text-xs font-black text-white">BEST VALUE</span>}
              <p className="text-xs font-black uppercase text-[#2E8F83]">Giảm {pkg.discount}%</p>
              <h3 className="mt-2 min-h-14 text-xl font-black">{pkg.name}</h3>
              <div className="mt-4"><strong className="text-2xl text-[#2E8F83]">{formatCurrency(pkg.price)}</strong><del className="ml-2 text-sm text-slate-400">{formatCurrency(pkg.originalPrice)}</del></div>
              <p className="mt-2 text-xs font-bold text-slate-500">{pkg.quantity}</p>
              <ul className="mt-5 flex-1 space-y-2">{pkg.benefits.map((benefit) => <li key={benefit} className="text-sm text-slate-600">✓ {benefit}</li>)}</ul>
              <button onClick={() => onSelect(pkg.id)} className={`mt-6 rounded-xl px-4 py-3 font-bold ${selectedPackage === pkg.id ? "bg-[#2E8F83] text-white" : "bg-[#EAF7F4] text-[#246F67]"}`}>{selectedPackage === pkg.id ? "Đã chọn gói" : "Chọn gói này"}</button>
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
