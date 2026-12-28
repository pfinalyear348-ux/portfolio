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
        <div className="flex items-end justify-between gap-6 mb-8 md:mb-12 lg:mb-6">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95]">Moments</h2>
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
              className={`[grid-area:1/1] rounded-2xl overflow-hidden bg-neutral-900 text-white flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${i > current ? 'translate-x-[102%]' : i < current ? 'scale-95' : ''}`}
            >
              {/* The whole photo on top. A blurred copy fills the space beside it.
                  Only this photo and the next one download; the rest wait until they are needed. */}
              <div className="relative overflow-hidden aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-[clamp(340px,calc(100vh-325px),680px)]">
                {i <= current + 1 && (
                  <>
                    <Photo src={photo.src} sizes="20px" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-50" />
                    <Photo src={photo.src} sizes="(min-width: 1024px) 60vw, 100vw" alt={photo.title} loading="lazy" className="relative w-full h-full object-contain" />
                  </>
                )}
              </div>

              {/* The writing underneath */}
              <figcaption className="flex-1 p-6 md:p-8 lg:px-10 lg:py-6 lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-10">
                <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-3 lg:mb-0 text-lime-400">{photo.title}</h3>
                <p className="text-base 2xl:text-lg leading-relaxed text-white/85">{photo.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
