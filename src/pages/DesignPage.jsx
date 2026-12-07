import Markdown from 'react-markdown';
import { useTranslation } from 'react-i18next';
import guide from '../../docs/design-system.md?raw';
import { Button, SectionLabel, StudioMark } from '../components/index.js';

const swatches = ['paper', 'ink', 'cyan', 'magenta', 'yellow'];

export function DesignPage() {
  const { t } = useTranslation();

  return (
    <main id="main" tabIndex={-1}>
      <div className="container section-space stack">
        <SectionLabel>{t('design.guideLabel')}</SectionLabel>
        <p>{t('design.guideLanguage')}</p>
        <div className="stack guide" lang="en">
          <Markdown components={{ h1: ({ children }) => <h1 className="display">{children}</h1> }}>{guide}</Markdown>
        </div>
      </div>
      <section className="surface surface-magenta section-band" aria-labelledby="examples-title">
        <div className="container section-space stack">
          <SectionLabel>{t('design.examplesLabel')}</SectionLabel>
          <h2 className="display" id="examples-title">{t('design.examplesTitle')}</h2>
          <ul className="swatches" aria-label={t('design.colorTokens')}>
            {swatches.map((name) => (
              <li key={name} className={`surface surface-${name}`}><strong>{t(`design.colors.${name}`)}</strong> <code>{`--${name}`}</code></li>
            ))}
          </ul>
          <div className="split specimen">
            <div className="stack">
              <h3>{t('design.splitTitle')}</h3>
              <p>{t('design.splitDescription')}</p>
              <Button type="button">{t('design.exampleButton')}</Button>
            </div>
            <StudioMark />
          </div>
        </div>
      </section>
    </main>
  );
}
