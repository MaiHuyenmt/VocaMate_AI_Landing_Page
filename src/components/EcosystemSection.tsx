import { useState } from "react";
import { vocamateConfig } from "../data/vocamate";

export function EcosystemSection() {
  const [open, setOpen] = useState(false);
  const { ecosystem, images } = vocamateConfig;
  return (
    <section id="ecosystem" className="bg-[#FAF7F2] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="mx-auto max-w-3xl text-center text-3xl font-black text-[#1F2937] md:text-4xl">{ecosystem.title}</h2>
        <button onClick={() => setOpen(true)} className="mx-auto mt-10 block overflow-hidden rounded-3xl shadow-xl">
          <img src={images.infographic} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = images.fallback; }} alt="Infographic tổng quan VocaMate AI" className="max-h-[560px] w-full object-contain" />
          <span className="block bg-[#1F2937] px-5 py-3 text-sm font-bold text-white">Nhấn để xem phóng to</span>
        </button>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[["Bộ tiêu chuẩn", ecosystem.standard], ["Hệ sinh thái mở rộng", ecosystem.extension]].map(([title, items]) => (
            <article key={title as string} className="rounded-3xl bg-white p-7 shadow-sm">
              <h3 className="text-xl font-black text-[#2E8F83]">{title as string}</h3>
              <ul className="mt-4 space-y-3">{(items as readonly string[]).map((item) => <li key={item} className="flex gap-3 text-sm text-slate-600"><b className="text-[#E66B50]">✓</b>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Xem ảnh sản phẩm" className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/85 p-5" onClick={() => setOpen(false)}>
          <button aria-label="Đóng" className="absolute right-5 top-5 size-11 rounded-full bg-white text-2xl" onClick={() => setOpen(false)}>×</button>
          <img src={images.infographic} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = images.fallback; }} alt="Infographic VocaMate AI phóng to" className="max-h-[90vh] max-w-[95vw] rounded-2xl object-contain" />
        </div>
      )}
    </section>
  );
}
