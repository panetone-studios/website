import { useLayoutEffect } from 'react';

const motionQuery = 'screen and (min-width: 52rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)';

export function useFounderHandoff(spreadRef) {
  useLayoutEffect(() => {
    const spread = spreadRef.current;
    if (!spread || typeof ResizeObserver !== 'function' || !CSS.supports('position', 'sticky')) {
      return;
    }

    const media = window.matchMedia(motionQuery);
    const viewport = window.visualViewport;
    const stage = spread.querySelector('.founder-stage');
    const nextProfile = spread.querySelector('[aria-labelledby="founder-eduardo"]');
    const nextPortrait = stage.querySelector('[data-founder="eduardo"] img');
    const revealTargets = Array.from(spread.querySelectorAll('[data-founder-reveal]'));
    let frame = null;

    function updateHandoff() {
      frame = null;
      if (spread.dataset.handoff !== 'true') {
        return;
      }

      const viewportHeight = viewport?.height ?? document.documentElement.clientHeight;
      const bounds = spread.getBoundingClientRect();
      if (bounds.top >= viewportHeight || bounds.bottom <= 0) {
        return;
      }

      const stickyTop = parseFloat(getComputedStyle(stage).insetBlockStart);
      const profile = nextProfile.getBoundingClientRect();
      const profileFits = profile.height <= viewportHeight - stickyTop;
      const hasReachedProfile = profileFits
        ? profile.bottom <= viewportHeight
        : profile.top <= stickyTop;
      const nextImageReady = nextPortrait.complete && nextPortrait.naturalWidth > 0;
      const activeFounder = hasReachedProfile && nextImageReady
        ? 'eduardo'
        : 'malu';
      const newlyVisible = revealTargets.filter((target) => {
        if (target.dataset.revealed === 'true') {
          return false;
        }

        const { top, bottom } = target.getBoundingClientRect();
        return bottom > stickyTop && top < viewportHeight;
      });

      if (spread.dataset.activeFounder !== activeFounder) {
        spread.dataset.activeFounder = activeFounder;
      }
      for (const target of newlyVisible) {
        target.dataset.revealed = 'true';
      }
    }

    function queueUpdate() {
      if (frame === null) {
        frame = window.requestAnimationFrame(updateHandoff);
      }
    }

    function measureFit() {
      const root = document.documentElement;
      const rem = parseFloat(getComputedStyle(root).fontSize);
      const viewportHeight = viewport?.height ?? root.clientHeight;
      const canHold = media.matches && (!viewport || viewport.scale <= 1)
        && root.clientWidth >= 52 * rem && viewportHeight >= 36 * rem;

      spread.dataset.handoff = String(canHold);
      queueUpdate();
    }

    const observer = new ResizeObserver(measureFit);
    observer.observe(spread);
    media.addEventListener('change', measureFit);
    viewport?.addEventListener('resize', measureFit);
    window.addEventListener('resize', measureFit);
    window.addEventListener('scroll', queueUpdate, { passive: true });
    nextPortrait.addEventListener('load', queueUpdate);
    measureFit();

    return () => {
      observer.disconnect();
      media.removeEventListener('change', measureFit);
      viewport?.removeEventListener('resize', measureFit);
      window.removeEventListener('resize', measureFit);
      window.removeEventListener('scroll', queueUpdate);
      nextPortrait.removeEventListener('load', queueUpdate);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [spreadRef]);
}
