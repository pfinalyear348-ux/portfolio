import { highlights } from '../data/portfolio';

export default function Highlights() {
  return (
    <section id="highlights-section" className="pt-28 md:pt-32 pb-4 w-full bg-[#FAF9F6]">
      <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-12">
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] mb-12 md:mb-16">
          Experience
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <article key={item.title} className="bg-white border border-black/10 rounded-lg p-7 md:p-8 flex flex-col">
              <p className="text-sm text-black/65 mb-8">{item.date}</p>
              <h3 className="text-xl md:text-2xl font-bold leading-tight mb-2">{item.title}</h3>
              <p className="text-sm font-medium text-black/65 mb-5">{item.place}</p>
              <p className="mt-auto lg:mt-0 text-black/75">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
