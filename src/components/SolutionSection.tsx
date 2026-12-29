import { useState } from "react";
import { vocamateConfig } from "../data/vocamate";

export function SolutionSection() {
  const [activeLesson, setActiveLesson] = useState(0);
  const { solution } = vocamateConfig;
  const lesson = solution.lessons[activeLesson];

  return (
    <section id="solution" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[.14em] text-voca-mint">Cách bé học mỗi ngày</p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-voca-navy md:text-5xl">{solution.title}</h2>
          <p className="mt-5 text-base leading-7 text-voca-navy-soft/75 md:text-lg">{solution.intro}</p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
          <div className="grid aspect-[1.23] place-items-center overflow-hidden rounded-[3rem] bg-voca-cream">
            <img src={lesson.image} alt={lesson.alt} className="h-[88%] w-[88%] object-contain" />
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            {solution.lessons.map((item, index) => {
              const active = index === activeLesson;
              return (
                <div key={item.title} className="border-b border-slate-100 last:border-0">
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setActiveLesson(index)}
                    className={`flex w-full items-center gap-4 px-5 py-5 text-left font-black transition-colors ${active ? "text-voca-navy" : "text-voca-navy-soft/75 hover:bg-voca-cream/60"}`}
                  >
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full ${active ? "bg-voca-amber text-voca-navy" : "bg-voca-cream text-voca-navy"}`}>{index + 1}</span>
                    <span className="text-lg md:text-xl">{item.title}</span>
                    <span className="ml-auto text-2xl">{active ? "−" : "+"}</span>
                  </button>
                  {active && <p className="px-5 pb-6 pl-[4.75rem] text-sm leading-6 text-voca-navy-soft/75 md:text-base">{item.text}</p>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-slate-200 shadow-[0_14px_40px_rgba(20,36,71,.08)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-voca-navy text-white">
                  <th className="sticky left-0 z-20 bg-voca-navy p-4">Tiêu chí</th>
                  <th className="p-4">Máy đọc thẻ thường</th>
                  <th className="p-4">App điện thoại / iPad</th>
                  <th className="bg-voca-mint p-4">VocaMate AI</th>
                </tr>
              </thead>
              <tbody>
                {solution.comparison.map((row) => (
                  <tr key={row[0]} className="border-t border-slate-100">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`p-4 ${index === 3 ? "bg-voca-mint/10 font-bold text-voca-mint" : cell === "Không" ? "font-bold text-[#DC2626]" : index === 0 ? "sticky left-0 z-10 bg-white font-bold text-voca-navy" : "text-slate-600"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
