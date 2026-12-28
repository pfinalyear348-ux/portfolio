import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Photo from './Photo';
import { moments } from '../data/portfolio';

export default function Moments() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(0); // where a finger first touched the cards

  const goTo = (i) => setCurrent(Math.max(0, Math.min(moments.length - 1, i)));

  // A swipe of more than 50 pixels moves to the next or previous card.
  const onTouchEnd = (e) => {
    const distance = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 50) goTo(current + (distance < 0 ? 1 : -1));
  };

  const arrow = 'w-12 h-12 md:w-14 md:h-14 rounded-full bg-black text-white flex items-center justify-center hover:bg-lime-400 hover:text-black transition-colors disabled:bg-black/10 disabled:text-black/40';

  return (
    <section id="moments-section" className="pt-28 pb-24 md:pb-32 w-full bg-[#FAF9F6]" aria-label="Photo cards">
      <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between gap-6 mb-8 md:mb-12 lg:mb-8">
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tight leading-[0.95]">Moments</h2>
          <div className="flex items-center gap-3">
            <span aria-live="polite" className="hidden sm:block mr-2 tabular-nums text-black/65">{current + 1} of {moments.length}</span>
            <button type="button" className={arrow} onClick={() => goTo(current - 1)} disabled={current === 0} aria-label="Previous photo"><ArrowLeft size={22} /></button>
            <button type="button" className={arrow} onClick={() => goTo(current + 1)} disabled={current === moments.length - 1} aria-label="Next photo"><ArrowRight size={22} /></button>
          </div>
        </div>

        {/* Every card sits in the same grid cell. Cards still to come wait on the right,
            then slide over the one before. */}
        <div
          className="isolate grid grid-cols-1 overflow-hidden rounded-2xl touch-pan-y"
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={onTouchEnd}
        >
          {moments.map((photo, i) => (
            <figure
              key={photo.src}
              aria-hidden={i !== current}
              style={{ zIndex: i }} // later cards lie on top of earlier ones
              className={`[grid-area:1/1] rounded-2xl overflow-hidden bg-neutral-900 text-white grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] lg:h-[clamp(420px,calc(100vh-230px),660px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${i > current ? 'translate-x-[102%]' : i < current ? 'scale-95' : ''}`}
            >
              {/* Only this photo and the next one download; the rest wait until they are needed. */}
              <Photo src={i <= current + 1 ? photo.src : undefined} sizes="(min-width: 1024px) 52vw, 100vw" alt={photo.title} loading="lazy" className="w-full h-full aspect-[4/3] lg:aspect-auto lg:min-h-0 object-cover [object-position:var(--phone)] lg:[object-position:var(--computer)]" style={{ "--phone": photo.position, "--computer": photo.widePosition || photo.position }} />
              <figcaption className="p-7 md:p-10 lg:p-12 flex flex-col lg:justify-center min-h-[190px]">
                <h3 className="text-2xl md:text-4xl 2xl:text-5xl font-bold leading-tight mb-3 md:mb-4 text-lime-400">{photo.title}</h3>
                <p className="text-base md:text-lg 2xl:text-xl leading-relaxed text-white/85 lg:max-w-lg">{photo.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
