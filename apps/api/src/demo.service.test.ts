import assert from 'node:assert/strict';
import test from 'node:test';
import { findDemoCleaners } from './demo.service';

test('API demo service filters synthetic cleaners by outward postcode', () => {
  const result = findDemoCleaners('SW1A 1AA');
  assert.equal(result.demo, true);
  assert.equal(result.count, 1);
  assert.equal(result.data[0]?.id, 'demo-02');
});

test('invalid input does not fall back to all cleaners', () => {
  assert.throws(() => findDemoCleaners('invalid address'), /valid UK postcode/);
});
