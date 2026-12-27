import { moreProjects } from '../data/portfolio';

export default function MoreProjects() {
  return (
    <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-12 pt-4 pb-20 md:pb-28 text-white">
      <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-8 md:mb-10">More projects</h3>
      <ul className="border-b border-white/15">
        {moreProjects.map((project) => (
          <li key={project.title} className="border-t border-white/15 py-6 grid md:grid-cols-[1.1fr_1.6fr] gap-x-12 gap-y-3">
            <div>
              <h4 className="text-xl md:text-2xl font-bold">{project.title}</h4>
              <p className="text-sm text-lime-400 mt-1">{project.category}</p>
            </div>
            <p className="text-white/75 leading-relaxed max-w-2xl">{project.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
