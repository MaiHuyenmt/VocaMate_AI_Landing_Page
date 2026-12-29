export function Footer() {
  return (
    <footer className="bg-voca-navy py-8 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm md:flex-row lg:px-10">
        <img src="/assets/vocamate-dark.svg" alt="VocaMate AI" width="180" height="43" className="h-9 w-auto" />
        <p>Máy đọc thẻ AI — học tiếng Anh không màn hình.</p>
        <a href="#top" className="font-bold hover:text-white">Lên đầu trang ↑</a>
      </div>
    </footer>
  );
}
