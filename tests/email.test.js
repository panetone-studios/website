import assert from 'node:assert/strict';
import { test } from 'node:test';
import { directEmail, emailDraft } from '../src/email.js';

const address = 'studio+hello@example.test';

test('encodes recipient, subject, punctuation and multiline body', () => {
  const subject = 'Hex & art? #1 + café';
  const message = 'Olá!\nHere are two lines & a question?';
  const draft = new URL(emailDraft(address, subject, message));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(decodeURIComponent(draft.pathname), address);
  assert.deepEqual([...draft.searchParams], [['subject', subject], ['body', message.replace('\n', '\r\n')]]);
  assert.equal(new URL(directEmail(address)).search, '');
});
