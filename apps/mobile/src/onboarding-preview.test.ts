import assert from 'node:assert/strict';
import test from 'node:test';
import { initialPreview, previewReducer, validatePreview } from './onboarding-preview';

test('cleaner-selected decimal rates are converted exactly to integer pence', () => {
  for (const [rate, pence] of [['0.01', 1], ['19.99', 1999], ['21.5', 2150], ['25', 2500]] as const) {
    assert.equal(validatePreview({ rate, areas: 'E1' }).profile?.hourlyRatePence, pence);
  }
});

test('invalid money and excessive precision cannot advance to review', () => {
  for (const rate of ['', '0', '-1', '1e2', 'NaN', 'Infinity', '20.001', '20,50', '£20', '9999999999', '.50']) {
    const result = previewReducer({ ...initialPreview(), fields: { rate, areas: 'E1' } }, { type: 'review' });
    assert.equal(result.stage, 'editing', rate);
    assert.equal(result.profile, null);
    assert.ok(result.errors.rate);
  }
});

test('outward areas normalise and deduplicate without accepting full locations', () => {
  assert.deepEqual(validatePreview({ rate: '20', areas: ' e1, SW1a, E1 ' }).profile?.serviceAreas, ['E1', 'SW1A']);
  for (const areas of ['', 'E1,', ',E1', 'SW1A 1AA', 'SW1A1AA', '10 Sample Street', 'E1; E2', Array(11).fill('E1').join(',')]) {
    assert.ok(validatePreview({ rate: '20', areas }).errors.areas, areas);
  }
});

test('pending simulation requires a valid reviewed profile and never creates approval fields', () => {
  const start = initialPreview();
  assert.deepEqual(previewReducer(start, { type: 'submit' }), start);
  const review = previewReducer(start, { type: 'review' });
  assert.equal(review.stage, 'review');
  const pending = previewReducer(review, { type: 'submit' });
  assert.equal(pending.stage, 'pending');
  assert.deepEqual(pending.profile, { hourlyRatePence: 2000, serviceAreas: ['E1', 'E2'] });
  assert.deepEqual(previewReducer(pending, { type: 'submit' }), pending);
});

test('editing invalidates an old reviewed snapshot before resubmission', () => {
  const pending = previewReducer(previewReducer(initialPreview(), { type: 'review' }), { type: 'submit' });
  const changed = previewReducer(pending, { type: 'change', field: 'rate', value: '32.10' });
  assert.equal(changed.stage, 'editing');
  assert.equal(changed.profile, null);
  assert.equal(previewReducer(changed, { type: 'submit' }).stage, 'editing');
  assert.equal(previewReducer(changed, { type: 'review' }).profile?.hourlyRatePence, 3210);
  assert.equal(pending.profile?.hourlyRatePence, 2000);
});

test('reset clears validation and pending state; explicit edit preserves chosen fields', () => {
  const pending = previewReducer(previewReducer(initialPreview(), { type: 'review' }), { type: 'submit' });
  const editing = previewReducer(pending, { type: 'edit' });
  assert.equal(editing.profile, null);
  assert.deepEqual(editing.fields, pending.fields);
  assert.deepEqual(previewReducer(pending, { type: 'reset' }), initialPreview());
  const invalid = previewReducer({ ...initialPreview(), fields: { rate: '', areas: '' } }, { type: 'review' });
  assert.equal(Object.keys(invalid.errors).length, 2);
  assert.deepEqual(previewReducer(invalid, { type: 'reset' }), initialPreview());
});
