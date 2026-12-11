import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changeQuantity, matchesProduct } from '../src/utils/storefront.ts';

test('keeps size variants separate and removes empty lines', () => {
  const original = { 'coat:M': 1 };
  const added = changeQuantity(changeQuantity(original, 'coat:L', 1), 'coat:M', 1);
  assert.deepEqual(added, { 'coat:M': 2, 'coat:L': 1 });
  assert.deepEqual(original, { 'coat:M': 1 });
  assert.deepEqual(changeQuantity(added, 'coat:L', -1), { 'coat:M': 2 });
  assert.deepEqual(changeQuantity({}, 'coat:L', -1), {});
});

test('search trims spaces and respects Turkish casing', () => {
  assert.equal(matchesProduct(['Işık', 'Light'], '  IŞIK  ', 'tr'), true);
  assert.equal(matchesProduct(['Palto', 'Coat'], 'coat', 'tr'), true);
  assert.equal(matchesProduct(['Palto', 'Coat'], 'dress', 'en'), false);
});
