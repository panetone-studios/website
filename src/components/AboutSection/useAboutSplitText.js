import { useEffect } from 'react';
import { animate } from 'motion/mini';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const minVisibleHeadingRatio = 0.001;
const maxGlyphDelaySeconds = 0.018;
const maxStaggerWindowSeconds = 0.32;

export function useAboutSplitText(headingRef) {
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || typeof IntersectionObserver !== 'function' || typeof heading.animate !== 'function') {
      return;
    }

    const preference = window.matchMedia(reducedMotionQuery);
    const header = document.querySelector('.site-header');
    const headerObserver = header && typeof ResizeObserver === 'function'
      ? new ResizeObserver(observeHeadingBelowHeader)
      : null;
    let intersectionObserver = null;
    let observedHeaderBottom = null;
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

    function onHeadingVisible(entries, observer) {
      const headingIsVisible = entries.some((entry) => entry.intersectionRatio >= minVisibleHeadingRatio);
      if (observer !== intersectionObserver || !headingIsVisible) {
        return;
      }

      stopObserving();
      if (preference.matches) {
        return;
      }

      glyphs = [...heading.querySelectorAll('[data-about-glyph]')];
      if (glyphs.length === 0) {
        return;
      }

      const staggerIntervals = Math.max(1, glyphs.length - 1);
      const staggerSeconds = Math.min(maxGlyphDelaySeconds, maxStaggerWindowSeconds / staggerIntervals);
      const run = animate(glyphs, {
        opacity: [0.65, 1],
        transform: ['translateY(0.35em)', 'translateY(0)'],
      }, {
        delay: (index) => index * staggerSeconds,
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      });
      animation = run;
      run.then(() => {
        if (animation === run) {
          clearReveal();
        }
      });
    }

    function observeHeadingBelowHeader() {
      const headerBottom = Math.ceil(header?.getBoundingClientRect().bottom ?? 0);
      if (headerBottom === observedHeaderBottom) {
        return;
      }

      observedHeaderBottom = headerBottom;
      intersectionObserver?.disconnect();
      intersectionObserver = new IntersectionObserver(onHeadingVisible, {
        rootMargin: `-${headerBottom}px 0px 0px`,
        threshold: minVisibleHeadingRatio,
      });
      intersectionObserver.observe(heading);
    }

    function stopObserving() {
      headerObserver?.disconnect();
      intersectionObserver?.disconnect();
      intersectionObserver = null;
    }

    observeHeadingBelowHeader();
    headerObserver?.observe(header, { box: 'border-box' });
    preference.addEventListener('change', updatePreference);

    return () => {
      stopObserving();
      preference.removeEventListener('change', updatePreference);
      clearReveal();
    };
  }, [headingRef]);
}
