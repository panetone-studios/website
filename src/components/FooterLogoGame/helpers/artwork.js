import whole from '@assets/PANETONELOGO_completa_1.svg';
import oneBite from '@assets/PANETONELOGO_vetor.svg';
import twoBites from '@assets/PANETONELOGO_mordida_3.svg';
import threeBites from '@assets/PANETONELOGO_mordida_4.svg';

import wholeSource from '@assets/PANETONELOGO_completa_1.svg?raw';
import oneBiteSource from '@assets/PANETONELOGO_vetor.svg?raw';
import twoBitesSource from '@assets/PANETONELOGO_mordida_3.svg?raw';
import threeBitesSource from '@assets/PANETONELOGO_mordida_4.svg?raw';

import { logoColors } from '../constants/gameConfig.js';

// Isolate the light wrapper shared by the four studio assets. The overlaid tint
// multiplies with the original art so the dark lettering remains readable.
function wrapperPath(source) {
  return source.match(/<path\b[^>]*\bid="Shape_2_copy"[^>]*\bd="([^"]+)"/)?.[1];
}

export const artwork = [
  [whole, wholeSource],
  [oneBite, oneBiteSource],
  [twoBites, twoBitesSource],
  [threeBites, threeBitesSource],
].map(([src, source]) => ({ src, wrapper: wrapperPath(source) }));

export function shuffleColors() {
  const colors = [...logoColors];

  for (let index = colors.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [colors[index], colors[other]] = [colors[other], colors[index]];
  }

  return colors;
}
