import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { founders } from '../../content.js';
import { useFounderHandoff } from './useFounderHandoff.js';

function FounderPortrait({ portrait }) {
  return <img {...portrait} alt="" loading="lazy" />;
}

export function FoundersSection() {
  const { t } = useTranslation('editorial');
  const spreadRef = useRef(null);
  useFounderHandoff(spreadRef);

  return (
    <section
      id="founders"
      tabIndex={-1}
      className="surface surface-paper section-band founders"
      aria-labelledby="founders-title"
    >
      <div className="container section-space founders-panel">
        <h2 id="founders-title" className="display founders-title">{t('founders.title')}</h2>
        <div className="founders-spread" ref={spreadRef}>
          <div className="founders-profiles">
            {founders.map(({ id, name, portrait }) => {
              const titleId = `founder-${id}`;
              const tags = t(`founders.${id}.tags`, { returnObjects: true });

              return (
                <article key={id} className="stack founder-profile" aria-labelledby={titleId}>
                  <div className="founder-heading">
                    <h3 id={titleId} className="display founder-name" data-founder-reveal translate="no">
                      {name}
                    </h3>
                    <h4 className="founder-role">{t(`founders.${id}.role`)}</h4>
                  </div>
                  <div className="founder-frame founder-inline-portrait">
                    <FounderPortrait portrait={portrait} />
                  </div>
                  <p className="lead" data-founder-reveal>{t(`founders.${id}.bio`)}</p>
                  {Array.isArray(tags) && tags.length > 0 && (
                    <ul className="founder-tags" role="list">
                      {tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
          <div className="founder-stage" aria-hidden="true">
            <div className="founder-frame founder-stage-frame" data-founder-reveal>
              {founders.map(({ id, portrait }) => (
                <div className="founder-stage-portrait" data-founder={id} key={id}>
                  <FounderPortrait portrait={portrait} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
