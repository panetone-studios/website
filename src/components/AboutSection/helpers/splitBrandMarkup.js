const brandMarkup = /^(?<before>.*?)<brand>(?<brand>.*?)<\/brand>(?<after>.*)$/su;

export function splitBrandMarkup(translation) {
  return translation.match(brandMarkup)?.groups ?? { before: translation, brand: '', after: '' };
}
