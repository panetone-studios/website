import { useEffect, useLayoutEffect, useState } from 'react';
import { scroll } from 'motion';

const revealQuery = 'screen and (min-width: 52rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)';

export function useManifestoReveal(sectionRef, panelRef, passageCount) {
  const [canHold, setCanHold] = useState(false);
  const [activePassage, setActivePassage] = useState(0);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || typeof ResizeObserver !== 'function') {
      return;
    }

    const media = window.matchMedia(revealQuery);
    const viewport = window.visualViewport;
    const readingElements = panel.querySelectorAll('h2, p');

    function measureFit() {
      if (!media.matches || (viewport && viewport.scale > 1)) {
        setCanHold(false);
        return;
      }

      const viewportHeight = viewport?.height ?? document.documentElement.clientHeight;
      // Use the compact header at rest so its transition cannot move hash destinations.
      const styles = getComputedStyle(panel);
      const headerSpace = parseFloat(styles.getPropertyValue('--header-space-compact'));
      const availableHeight = viewportHeight - headerSpace;
      const panelPadding = parseFloat(styles.paddingBlockStart) + parseFloat(styles.paddingBlockEnd);
      // The held passages share one grid cell, so only the tallest item needs to fit.
      const tallestItem = Math.max(...Array.from(readingElements, (element) => element.offsetHeight));
      setCanHold(tallestItem + panelPadding <= availableHeight);
    }

    const observer = new ResizeObserver(measureFit);
    for (const element of readingElements) {
      observer.observe(element, { box: 'border-box' });
    }
    media.addEventListener('change', measureFit);
    window.addEventListener('resize', measureFit);
    viewport?.addEventListener('resize', measureFit);
    measureFit();

    return () => {
      observer.disconnect();
      media.removeEventListener('change', measureFit);
      window.removeEventListener('resize', measureFit);
      viewport?.removeEventListener('resize', measureFit);
    };
  }, [panelRef]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!canHold || !section) {
      return;
    }

    let previousPassage = -1;
    return scroll((progress) => {
      const passage = Math.min(Math.floor(progress * passageCount), passageCount - 1);
      if (passage !== previousPassage) {
        previousPassage = passage;
        setActivePassage(passage);
      }
    }, { target: section, offset: ['start start', 'end end'] });
  }, [canHold, passageCount, sectionRef]);

  return { canHold, activePassage };
}
