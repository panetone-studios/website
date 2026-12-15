import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { studio } from '../../content.js';
import { useAboutReadingHold } from './useAboutReadingHold.js';
import { useAboutSplitText } from './useAboutSplitText.js';

const graphemes = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
  : null;

function renderSplitWords(copy) {
  return copy.split(/([ \t\r\n]+)/u).map((part, wordIndex) => {
    if (!part || wordIndex % 2 === 1) {
      return part;
    }

    const glyphs = graphemes
      ? Array.from(graphemes.segment(part), ({ segment }) => segment)
      : Array.from(part);

    return (
      <span className="about-word" key={wordIndex}>
        {glyphs.map((glyph, glyphIndex) => {
          if (glyph === '\u00a0' || glyph === '\u202f') {
            return glyph;
          }
          return <span className="about-glyph" data-about-glyph key={glyphIndex}>{glyph}</span>;
        })}
      </span>
    );
  });
}

function withStudioName(copy, renderText = (text) => text) {
  const nameStart = copy.indexOf(studio.name);
  if (nameStart === -1) {
    return renderText(copy);
  }

  const nameEnd = nameStart + studio.name.length;
  const punctuation = copy.slice(nameEnd).match(/^[!?.…,:;]+/u)?.[0] ?? '';
  const groupEnd = nameEnd + punctuation.length;

  return (
    <>
      {renderText(copy.slice(0, nameStart))}
      <span className="about-studio-name" translate="no">{renderText(copy.slice(nameStart, groupEnd))}</span>
      {renderText(copy.slice(groupEnd))}
    </>
  );
}

export function AboutSection() {
  const { t } = useTranslation('editorial');
  const title = t('studio.aboutTitle');
  const nameStart = title.indexOf(studio.name);
  const greeting = nameStart === -1 ? title : title.slice(0, nameStart).trimEnd();
  const signature = nameStart === -1 ? '' : title.slice(nameStart);
  const heading = useRef(null);
  const panel = useRef(null);
  const panelFits = useAboutReadingHold(panel);
  useAboutSplitText(heading);

  return (
    <section id="about" tabIndex={-1} className="about-section surface surface-yellow section-band" aria-labelledby="about-title" data-panel-fits={panelFits}>
      <div className="about-panel container split section-space" ref={panel}>
        <h2 id="about-title" className="about-title display" aria-label={title} ref={heading}>
          <span aria-hidden="true" key={title}>
            <span className="about-phrase">{renderSplitWords(greeting)}</span>
            {greeting && signature ? ' ' : null}
            {signature ? (
              <span className="about-phrase">{withStudioName(signature, renderSplitWords)}</span>
            ) : null}
          </span>
        </h2>
        <p className="lead about-copy">{withStudioName(t('studio.about'))}</p>
      </div>
    </section>
  );
}
