import { certifications } from '../data/portfolio';

export default function Certifications() {
  return (
    <section id="certifications-section" className="pt-28 md:pt-32 pb-4 w-full bg-[#FAF9F6]">
      <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-12">
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95] mb-12 md:mb-16">
          Certifications
        </h2>
        <ul className="border-b border-black/15">
          {certifications.map((item) => (
            <li key={item.title} className="border-t border-black/15 py-7 grid md:grid-cols-[1.2fr_1fr] gap-x-12 gap-y-3">
              <div>
                <h3 className="text-xl md:text-2xl font-bold leading-tight">{item.title}</h3>
                <p className="text-sm font-medium text-black/65 mt-2">{item.issuer}</p>
              </div>
              <div className="text-black/75 leading-relaxed">
                <p>{item.text}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="inline-block mt-2 font-bold underline">
                    Verify certificate
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
