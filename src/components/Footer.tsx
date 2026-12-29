export function Footer() {
  return (
    <footer className="bg-voca-navy py-8 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm sm:px-0 md:flex-row md:text-left">
          <img src="/brand/vocamate-dark.svg" alt="VocaMate AI" width="180" height="43" className="h-9 w-auto" />
          <p>Máy đọc thẻ AI — học tiếng Anh không màn hình.</p>
          <a href="#top" className="min-h-11 whitespace-nowrap font-bold hover:text-white">Lên đầu trang ↑</a>
        </div>
        <div className="relative mt-5 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs md:flex-row">
          <p className="text-slate-400">© 2026 VocaMate AI</p>
          <p className="order-last max-w-full text-center text-slate-400 md:order-none md:absolute md:left-1/2 md:-translate-x-1/2">
            Hình máy và ứng dụng là minh họa. Sản phẩm thực tế có thể thay đổi.
          </p>
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-center font-bold text-white">
            <span className="size-2 shrink-0 rounded-full bg-[#F5B82E]" aria-hidden="true"></span>
            <span>Đang phát triển bởi đội ngũ LexiCore</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
