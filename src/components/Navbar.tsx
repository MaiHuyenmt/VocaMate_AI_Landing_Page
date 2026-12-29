import { useState } from "react";

const links = [
  ["Sản phẩm", "#ecosystem"],
  ["Cách hoạt động", "#solution"],
  ["Ưu đãi", "#pricing"],
  ["Hỏi đáp", "#hoi-dap"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="/" className="inline-flex shrink-0 items-center transition-transform duration-200 hover:scale-105">
          <img src="/assets/vocamate.svg" alt="VocaMate AI" width="200" height="48" className="h-9 w-auto md:h-10" />
        </a>
        <button className="rounded-lg p-2 md:hidden" aria-label="Mở menu" onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-voca-navy"></span><span className="my-1.5 block h-0.5 w-6 bg-voca-navy"></span><span className="block h-0.5 w-6 bg-voca-navy"></span>
        </button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-5 top-17 flex-col gap-1 rounded-2xl bg-white p-3 shadow-xl md:static md:flex md:flex-1 md:flex-row md:items-center md:justify-center md:gap-8 md:bg-transparent md:p-0 md:shadow-none lg:gap-12`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-black text-black hover:text-voca-mint">{label}</a>)}
          <a href="#preorder-form" onClick={() => setOpen(false)} className="rounded-full bg-[#075A9F] px-5 py-3 text-center text-sm font-black text-white shadow-md shadow-blue-200 hover:bg-[#20268A] md:hidden">Giữ suất 0đ →</a>
        </nav>
        <a href="#preorder-form" className="hidden shrink-0 rounded-full bg-[#075A9F] px-5 py-3 text-center text-sm font-black text-white shadow-md shadow-blue-200 hover:bg-[#20268A] md:inline-flex">Giữ suất 0đ →</a>
      </div>
    </header>
  );
}
