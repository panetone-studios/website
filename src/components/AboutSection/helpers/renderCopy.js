import { createElement, Fragment } from 'react';

export function renderCopy({ before, brand, after }, renderText = (text) => text) {
  const beforeBrand = renderText(before);
  const brandElement = brand
    ? createElement('span', { className: 'about-studio-name', translate: 'no' }, renderText(brand))
    : null;
  const afterBrand = renderText(after);

  return createElement(Fragment, null, beforeBrand, brandElement, afterBrand);
}
