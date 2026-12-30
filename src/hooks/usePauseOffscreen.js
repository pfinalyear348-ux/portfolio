import { useEffect } from 'react';

// Stops the endless animations of every section that is not on screen, which saves battery
// and keeps slower phones quick. The matching rule is [data-offscreen] in index.css.
export default function usePauseOffscreen(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => target.toggleAttribute('data-offscreen', !isIntersecting));
    });
    [...ref.current.children].forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ref]);
}
