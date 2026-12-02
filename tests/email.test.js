import assert from 'node:assert/strict';
import { test } from 'node:test';
import { directEmail } from '../src/email.js';

test('encodes the recipient without adding draft fields', () => {
  const address = 'studio+hello@example.test';
  const link = new URL(directEmail(address));
  assert.equal(link.protocol, 'mailto:');
  assert.equal(decodeURIComponent(link.pathname), address);
  assert.equal(link.search, '');
});
