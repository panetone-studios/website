import whole from '@assets/PANETONELOGO_completa_1.svg';
import oneBite from '@assets/PANETONELOGO_vetor.svg';
import twoBites from '@assets/PANETONELOGO_mordida_3.svg';
import threeBites from '@assets/PANETONELOGO_mordida_4.svg';

import wholeSource from '@assets/PANETONELOGO_completa_1.svg?raw';
import oneBiteSource from '@assets/PANETONELOGO_vetor.svg?raw';
import twoBitesSource from '@assets/PANETONELOGO_mordida_3.svg?raw';
import threeBitesSource from '@assets/PANETONELOGO_mordida_4.svg?raw';

import { logoColors } from '../constants/gameConfig.js';

// A luminance mask exposes all dark artwork and leaves its light cutouts clear.
// The visible color comes from CSS tokens, including after every bite.
function artworkMask(source) {
  const mask = source.replace(/#171429|#fff\b/gi, (color) => (
    color.toLowerCase() === '#171429' ? '#fff' : '#000'
  ));

  return `data:image/svg+xml,${encodeURIComponent(mask)}`;
}

export const artwork = [
  [whole, wholeSource],
  [oneBite, oneBiteSource],
  [twoBites, twoBitesSource],
  [threeBites, threeBitesSource],
].map(([src, source]) => ({ src, mask: artworkMask(source) }));

export function shuffleColors() {
  const colors = [...logoColors];

  for (let index = colors.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [colors[index], colors[other]] = [colors[other], colors[index]];
  }

  return colors;
}
