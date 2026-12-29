import { vocamateConfig } from "../data/vocamate";

export function RoadmapSection() {
  const { roadmap } = vocamateConfig;
  return (
    <section id="roadmap" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="text-center text-3xl font-black text-voca-navy md:text-4xl">{roadmap.title}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {roadmap.milestones.map((item, index) => (
            <article key={item.date} className="relative rounded-3xl border border-slate-200 p-7">
              <span className="grid size-10 place-items-center rounded-full bg-voca-amber font-black text-voca-navy">{index + 1}</span>
              <p className="mt-5 text-xs font-black uppercase tracking-wide text-voca-mint">{item.date}</p>
              <h3 className="mt-2 text-xl font-black">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div id="hoi-dap" className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-voca-cream p-6 md:p-10">
          <div className="absolute -right-10 -top-10 size-40 rounded-full bg-voca-amber/25 blur-2xl" aria-hidden="true"></div>
          <div className="absolute -bottom-16 left-[36%] size-44 rounded-full bg-voca-ai-purple/15 blur-3xl" aria-hidden="true"></div>
          <div className="relative grid items-center gap-8 md:grid-cols-[40%_60%]">
            <div>
              <p className="inline-flex rounded-full bg-voca-mint/15 px-3 py-1.5 text-xs font-black uppercase tracking-[.14em] text-voca-mint">Giải đáp nhanh</p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-voca-navy md:text-4xl">Bố mẹ thường hỏi</h2>
              <p className="mt-3 text-sm leading-6 text-voca-navy-soft/75">Giải đáp những điều bố mẹ quan tâm nhất trước khi giữ suất cho bé.</p>
              <img src="/assets/faq-family-learning.webp" alt="Mẹ và bé đang cùng học VocaMate AI" className="mx-auto mt-5 max-h-[300px] w-full max-w-[420px] object-contain md:max-h-[380px]" />
              <div className="mt-4 rounded-2xl border border-voca-amber/35 bg-white/85 p-4 text-sm leading-6 text-voca-navy-soft/80">
                <b className="block text-voca-navy">Bố mẹ cần thêm thông tin?</b>
                Đội ngũ VocaMate AI sẽ xác nhận qua Zalo sau khi nhận đăng ký.
              </div>
            </div>
            <div className="relative space-y-3 pt-8">
              <span className="absolute -left-1 -top-1 flex h-7 w-10 items-end justify-end gap-1.5" aria-hidden="true">
                <i className="block h-2 w-1.5 -rotate-[35deg] rounded-full bg-voca-amber"></i>
                <i className="block h-3 w-1.5 -rotate-[20deg] rounded-full bg-voca-amber"></i>
                <i className="block h-4 w-1.5 rotate-[5deg] rounded-full bg-voca-amber"></i>
              </span>
              {roadmap.faq.map((item, index) => (
                <details key={item.question} open={index === 0} className="group rounded-2xl border border-voca-navy/10 bg-white p-4 shadow-[0_8px_24px_rgba(20,36,71,.06)] sm:p-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 font-black text-voca-navy marker:hidden">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-voca-mint/15 text-sm text-voca-mint group-open:hidden">+</span>
                    <img src="/assets/faq-question-icon.png" alt="" aria-hidden="true" className="hidden size-8 shrink-0 object-contain group-open:block" />
                    <span className="min-w-0 flex-1">{item.question}</span>
                    <span className="ml-auto grid size-7 shrink-0 place-items-center rounded-full bg-voca-cream text-voca-navy group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 pl-10 text-sm leading-6 text-voca-navy-soft/75">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
