import { useEffect, useState } from 'react';

export function useAboutPanelFitsBelowHeader(panelRef) {
  const [panelFits, setPanelFits] = useState(false);

  useEffect(() => {
    const panel = panelRef.current;
    const header = document.querySelector('.site-header');
    if (!panel || !header || typeof ResizeObserver !== 'function') {
      return;
    }

    const viewport = window.visualViewport;

    function measureFit() {
      const viewportHeight = viewport?.height ?? document.documentElement.clientHeight;
      const availableHeight = viewportHeight - header.getBoundingClientRect().bottom;
      const panelHeight = panel.getBoundingClientRect().height;
      setPanelFits(panelHeight <= availableHeight);
    }

    const observer = new ResizeObserver(measureFit);
    observer.observe(panel, { box: 'border-box' });
    observer.observe(header, { box: 'border-box' });
    window.addEventListener('resize', measureFit);
    viewport?.addEventListener('resize', measureFit);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureFit);
      viewport?.removeEventListener('resize', measureFit);
    };
  }, [panelRef]);

  return panelFits;
}
