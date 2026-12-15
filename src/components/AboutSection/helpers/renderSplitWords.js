import { createElement } from 'react';

const graphemeSegmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
  : null;
const breakableWhitespace = /([ \t\r\n]+)/u;
const whitespaceOnly = /^[ \t\r\n]+$/u;

export function renderSplitWords(text) {
  return text.split(breakableWhitespace).map((word, wordIndex) => {
    if (!word || whitespaceOnly.test(word)) {
      return word;
    }

    const glyphs = graphemeSegmenter
      ? Array.from(graphemeSegmenter.segment(word), ({ segment }) => segment)
      : Array.from(word);

    const renderedGlyphs = glyphs.map((glyph, glyphIndex) => {
      if (glyph === '\u00a0' || glyph === '\u202f') {
        return glyph;
      }

      return createElement('span', {
        className: 'about-glyph',
        'data-about-glyph': true,
        key: glyphIndex,
      }, glyph);
    });

    return createElement('span', { className: 'about-word', key: wordIndex }, renderedGlyphs);
  });
}
