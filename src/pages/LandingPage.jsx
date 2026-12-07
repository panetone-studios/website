import { useTranslation } from 'react-i18next';
import { studio, hex } from '../content.js';
import { CurrentWork, SectionLabel, StudioMark } from '../components/index.js';

export function LandingPage() {
  const { t } = useTranslation(['ui', 'editorial']);

  return (
    <main id="main" tabIndex={-1}>
      <section className="hero container section-space" aria-labelledby="studio-title">
        <div className="hero-copy stack">
          <h1 className="display hero-title" id="studio-title">{studio.name}</h1>
          <p className="lead">{t('editorial:studio.introduction')}</p>
        </div>
        <div className="hero-art"><StudioMark /></div>
      </section>
      <section id="hex" tabIndex={-1} className="surface surface-ink section-band" aria-labelledby="hex-title">
        <CurrentWork />
        <div className="container split section-space">
          <div className="stack">
            <SectionLabel>{t('landing.project')}</SectionLabel>
            <h2 className="display" id="hex-title">{hex.name}</h2>
          </div>
          <div className="stack">
            <p className="lead">{t('editorial:hex.description')}</p>
            {hex.media && <img src={hex.media.src} alt={hex.media.alt} loading="lazy" />}
          </div>
        </div>
      </section>
      <section id="about" tabIndex={-1} className="surface surface-yellow section-band" aria-labelledby="about-title">
        <div className="container split section-space">
          <div className="stack">
            <SectionLabel>{t('landing.about')}</SectionLabel>
            <h2 className="display" id="about-title">{t('editorial:studio.aboutTitle')}</h2>
          </div>
          <p className="lead">{t('editorial:studio.about')}</p>
        </div>
      </section>
    </main>
  );
}
