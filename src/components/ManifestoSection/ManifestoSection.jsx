import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useManifestoReveal } from './useManifestoReveal.js';

const passageKeys = ['studio', 'expression', 'process', 'closing'];

export function ManifestoSection() {
  const { t } = useTranslation(['ui', 'editorial']);
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const { canHold, activePassage } = useManifestoReveal(sectionRef, panelRef, passageKeys.length);

  return (
    <section
      id="manifesto"
      tabIndex={-1}
      className="surface surface-magenta section-band manifesto"
      aria-labelledby="manifesto-title"
      data-reveal={canHold}
      ref={sectionRef}
    >
      <div className="container split section-space manifesto-panel" ref={panelRef}>
        <h2 id="manifesto-title" className="display manifesto-title">
          {t('navigation.manifesto')}
        </h2>
        <div className="stack manifesto-copy">
          {passageKeys.map((key, index) => (
            <p key={key} className="lead manifesto-passage" data-active={index === activePassage}>
              {t(`editorial:manifesto.${key}`)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
