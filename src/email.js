export function directEmail(address) {
  return `mailto:${encodeURIComponent(address).replace('%40', '@')}`;
}

export function emailDraft(address, subject, message) {
  const body = message.replace(/\r\n|\r|\n/g, '\r\n');
  return `${directEmail(address)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
