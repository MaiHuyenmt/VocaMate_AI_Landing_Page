import { vocamateConfig } from "../data/vocamate";

export function RoadmapSection() {
  const { roadmap } = vocamateConfig;
  return (
    <section id="roadmap" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="text-center text-3xl font-black text-[#1F2937] md:text-4xl">{roadmap.title}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {roadmap.milestones.map((item, index) => (
            <article key={item.date} className="relative rounded-3xl border border-slate-200 p-7">
              <span className="grid size-10 place-items-center rounded-full bg-[#E66B50] font-black text-white">{index + 1}</span>
              <p className="mt-5 text-xs font-black uppercase tracking-wide text-[#2E8F83]">{item.date}</p>
              <h3 className="mt-2 text-xl font-black">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
