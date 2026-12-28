import { vocamateConfig } from "../data/vocamate";

export function SolutionSection() {
  const { solution } = vocamateConfig;
  return (
    <section id="solution" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="mx-auto max-w-3xl text-center text-3xl font-black text-[#1F2937] md:text-4xl">{solution.title}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {solution.steps.map((step, index) => (
            <article key={step.title} className="relative rounded-3xl bg-[#F2FAF8] p-7 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#2E8F83] text-xl font-black text-white">{index + 1}</span>
              <h3 className="mt-5 text-xl font-black">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.text}</p>
              {index < 2 && <span className="absolute -right-4 top-1/2 hidden text-2xl text-[#E66B50] md:block">→</span>}
            </article>
          ))}
        </div>
        <div className="mt-14 overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead><tr className="bg-[#1F2937] text-white"><th className="p-4">Tiêu chí</th><th className="p-4">Máy đọc thẻ thường</th><th className="p-4">App điện thoại / iPad</th><th className="bg-[#2E8F83] p-4">VocaMate AI</th></tr></thead>
              <tbody>{solution.comparison.map((row) => <tr key={row[0]} className="border-t border-slate-100">{row.map((cell, index) => <td key={cell} className={`p-4 ${index === 3 ? "bg-[#EFF9F7] font-bold text-[#246F67]" : cell === "Không" ? "font-bold text-[#DC2626]" : index === 0 ? "font-bold" : "text-slate-600"}`}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
