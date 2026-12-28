import { useState } from "react";

const links = [
  ["Giải pháp", "#solution"],
  ["Sản phẩm", "#ecosystem"],
  ["Ưu đãi", "#pricing"],
  ["Lộ trình", "#roadmap"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#FFFDF9]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="/" className="inline-flex shrink-0 items-center gap-2.5 font-black text-[#1F2937] transition-transform duration-200 hover:scale-105">
          <img src="/images/vocamate-logo.webp" alt="VocaMate AI" width="32" height="32" className="aspect-square size-8 rounded-[10px] object-cover md:size-9" />
          <span className="text-lg md:text-xl">VocaMate <b className="text-[#E66B50]">AI</b></span>
        </a>
        <button className="rounded-lg p-2 md:hidden" aria-label="Mở menu" onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-[#1F2937]"></span><span className="my-1.5 block h-0.5 w-6 bg-[#1F2937]"></span><span className="block h-0.5 w-6 bg-[#1F2937]"></span>
        </button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-5 top-17 flex-col gap-1 rounded-2xl bg-white p-3 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-6 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:text-[#2E8F83]">{label}</a>)}
          <a href="#preorder-form" onClick={() => setOpen(false)} className="rounded-xl bg-[#E66B50] px-5 py-3 text-center text-sm font-bold text-white shadow-md shadow-orange-200 hover:bg-[#d95a40]">Đặt trước</a>
        </nav>
      </div>
    </header>
  );
}
