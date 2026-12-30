let lastJump = -Infinity;

// Go straight to a section, with no scrolling effect.
export function jumpTo(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  lastJump = performance.now();

  const go = () => {
    const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY));
    // Lenis runs the smooth mouse-wheel scrolling, so it has to be told about the jump.
    if (window.lenisInstance) window.lenisInstance.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo({ top, behavior: 'instant' });
  };

  // On phones, sections get their real height only when reached, so keep lined up for a few frames.
  let frames = 15;
  const settle = () => {
    go();
    frames -= 1;
    if (frames > 0) requestAnimationFrame(settle);
  };
  settle();
}

// True just after a jump, so the section shows at once instead of fading in.
export const justJumped = () => performance.now() - lastJump < 400;
