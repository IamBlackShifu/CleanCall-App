import assert from 'node:assert/strict';
import test from 'node:test';
import { parseCleanerSearchResponse, searchDemoCleaners } from './index';

const valid = () => searchDemoCleaners('SW1A');
test('decoder accepts demo profiles and empty results', () => {
  assert.deepEqual(parseCleanerSearchResponse(valid()), valid());
  assert.deepEqual(parseCleanerSearchResponse({ demo: true, count: 0, data: [] }), { demo: true, count: 0, data: [] });
});
test('decoder rejects malformed envelopes and inconsistent counts', () => {
  for (const value of [null, false, 'text', [], {}, { ...valid(), demo: false }, { ...valid(), count: 2 }, { ...valid(), count: '1' }, { ...valid(), data: null }]) {
    assert.throws(() => parseCleanerSearchResponse(value), /unexpected response/);
  }
});
test('decoder rejects unsafe profile fields before rendering', () => {
  for (const patch of [{ id: '' }, { displayName: null }, { headline: [] }, { serviceAreas: 'E1' },
    { serviceAreas: [null] }, { serviceAreas: [] }, { hourlyRatePence: -1 }, { hourlyRatePence: 1.5 },
    { hourlyRatePence: Infinity }, { hourlyRatePence: Number.MAX_SAFE_INTEGER + 1 }, { demoOnly: false }]) {
    const response = valid(); response.data = [{ ...response.data[0], ...patch }] as typeof response.data;
    assert.throws(() => parseCleanerSearchResponse(response), /unexpected response/);
  }
  assert.throws(() => parseCleanerSearchResponse({ demo: true, count: 1, data: [null] }), /unexpected response/);
});
test('decoder rejects duplicate IDs used as UI keys', () => {
  const profile = valid().data[0];
  assert.throws(() => parseCleanerSearchResponse({ demo: true, count: 2, data: [profile, profile] }), /unexpected response/);
});
test('decoder copies public data and drops unrelated fields', () => {
  const response = valid();
  const parsed = parseCleanerSearchResponse({ ...response, secret: 'not public', data: [{ ...response.data[0], privateNotes: 'not public' }] });
  assert.deepEqual(parsed, response);
  assert.notEqual(parsed.data[0], response.data[0]);
  assert.notEqual(parsed.data[0].serviceAreas, response.data[0].serviceAreas);
});
