export function directEmail(address) {
  return `mailto:${encodeURIComponent(address).replace('%40', '@')}`;
}
