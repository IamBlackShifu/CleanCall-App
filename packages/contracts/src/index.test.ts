import assert from 'node:assert/strict';
import test from 'node:test';
import { InvalidPostcodeError, formatGbp, parseUkPostcode, searchDemoCleaners } from './index';

test('postcode input trims, uppercases and extracts UK outward code', () => {
  assert.equal(parseUkPostcode(' sw1a 1aa '), 'SW1A');
  assert.equal(parseUkPostcode('e1'), 'E1');
  assert.equal(parseUkPostcode(''), undefined);
});

test('malformed postcodes are rejected rather than silently matching all results', () => {
  assert.throws(() => parseUkPostcode('E@@'), /valid UK postcode/);
  assert.throws(() => searchDemoCleaners('other country'), /valid UK postcode/);
});

test('demo search returns only corresponding synthetic coverage areas', () => {
  const result = searchDemoCleaners('E1 6AN');
  assert.equal(result.demo, true);
  assert.equal(result.count, 2);
  assert.ok(result.data.every((cleaner) => cleaner.demoOnly && cleaner.serviceAreas.includes('E1')));
});

test('unfiltered list is explicitly marked demo only', () => {
  assert.equal(searchDemoCleaners().count, 3);
});

test('currency uses integer pence and rejects invalid amounts', () => {
  assert.equal(formatGbp(2250), '£22.50');
  assert.throws(() => formatGbp(22.5), /integer pence/);
  assert.throws(() => formatGbp(-100), /integer pence/);
});

test('compact complete postcodes preserve the correct outward code', () => {
  assert.equal(parseUkPostcode('E16AN'), 'E1');
  assert.equal(parseUkPostcode('SW1A1AA'), 'SW1A');
  assert.equal(parseUkPostcode('E14'), 'E14');
  assert.deepEqual(searchDemoCleaners('E16AN'), searchDemoCleaners('E1 6AN'));
});


test('non-string and oversized postcode values produce a safe validation error', () => {
  for (const input of [null, 123, true, ['E1', 'E2'], { area: 'E1' }, 'E'.repeat(33)]) {
    assert.throws(() => parseUkPostcode(input), InvalidPostcodeError);
  }
  assert.equal(parseUkPostcode(undefined), undefined);
  assert.equal(parseUkPostcode('   '), undefined);
});
