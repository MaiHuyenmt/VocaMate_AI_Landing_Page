import { vocamateConfig } from "../data/vocamate";

export function PainPointsSection() {
  const { painPoints } = vocamateConfig;
  return (
    <section className="bg-voca-card py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="mx-auto max-w-3xl text-center text-3xl font-black leading-tight text-voca-navy md:text-4xl">{painPoints.title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {painPoints.items.map((item, index) => (
            <article key={item.title} className="rounded-3xl border border-voca-amber/20 bg-white p-7 shadow-[0_12px_35px_rgba(20,36,71,.08)]">
              <span className={`grid size-12 place-items-center rounded-2xl text-xl font-black ${index === 0 ? "bg-voca-ai-purple/15 text-voca-ai-violet" : index === 1 ? "bg-voca-mint/15 text-voca-mint" : "bg-voca-amber/20 text-voca-navy"}`}>{index + 1}</span>
              <h3 className="mt-5 text-xl font-black">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
