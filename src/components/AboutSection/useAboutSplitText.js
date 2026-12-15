import { useEffect } from 'react';
import { animate } from 'motion/mini';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export function useAboutSplitText(headingRef) {
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || typeof IntersectionObserver !== 'function' || typeof heading.animate !== 'function') {
      return;
    }

    const preference = window.matchMedia(reducedMotionQuery);
    let animation = null;
    let glyphs = [];

    function clearReveal() {
      animation?.cancel();
      animation = null;
      for (const glyph of glyphs) {
        glyph.style.removeProperty('opacity');
        glyph.style.removeProperty('transform');
      }
      glyphs = [];
    }

    function updatePreference() {
      if (preference.matches) {
        clearReveal();
      }
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }

      observer.disconnect();
      if (preference.matches) {
        return;
      }

      glyphs = [...heading.querySelectorAll('[data-about-glyph]')];
      if (glyphs.length === 0) {
        return;
      }

      const stagger = Math.min(0.018, 0.32 / Math.max(1, glyphs.length - 1));
      const run = animate(glyphs, {
        opacity: [0.65, 1],
        transform: ['translateY(0.35em)', 'translateY(0)'],
      }, {
        delay: (index) => index * stagger,
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      });
      animation = run;
      run.then(() => {
        if (animation === run) {
          clearReveal();
        }
      });
    });

    observer.observe(heading);
    preference.addEventListener('change', updatePreference);

    return () => {
      observer.disconnect();
      preference.removeEventListener('change', updatePreference);
      clearReveal();
    };
  }, [headingRef]);
}
