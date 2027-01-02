import test from 'node:test';
import assert from 'node:assert/strict';
import { initialJourney, journeyReducer as reduce, type Journey } from './journey';

for (const role of ['customer', 'cleaner'] as const) {
  test(`${role} retains its own account and workspace path`, () => {
    let state: Journey = reduce(initialJourney, { type: 'choose', role });
    state = reduce(state, { type: 'account', screen: 'signup' });
    state = reduce(state, { type: 'account', screen: 'login' });
    assert.deepEqual(state, { screen: 'login', role });
    state = reduce(state, { type: 'enter' });
    assert.deepEqual(state, { screen: 'workspace', role });
    assert.deepEqual(reduce(state, { type: 'choose', role: role === 'customer' ? 'cleaner' : 'customer' }), state);
    assert.deepEqual(reduce(state, { type: 'account', screen: 'login' }), state);
    assert.deepEqual(reduce(state, { type: 'back' }), { screen: 'entry', role });
  });
}
test('guest discovery is exclusively a customer entry action', () => {
  const cleaner = reduce(initialJourney, { type: 'choose', role: 'cleaner' });
  assert.deepEqual(reduce(cleaner, { type: 'guest' }), cleaner);
  const customer = reduce(initialJourney, { type: 'choose', role: 'customer' });
  assert.deepEqual(reduce(customer, { type: 'guest' }), { screen: 'workspace', role: 'customer' });
  assert.deepEqual(reduce(initialJourney, { type: 'enter' }), initialJourney);
  assert.deepEqual(reduce(customer, { type: 'enter' }), customer);
});
test('changing journeys requires leaving the selected entry', () => {
  const selected = reduce(initialJourney, { type: 'choose', role: 'cleaner' });
  const choose = reduce(selected, { type: 'back' });
  assert.deepEqual(choose, initialJourney);
  assert.deepEqual(reduce(choose, { type: 'choose', role: 'customer' }), { screen: 'entry', role: 'customer' });
});

test('recovery returns to the same role login and cannot grant workspace entry', () => {
 for (const role of ['customer', 'cleaner'] as const) {
  const recovery = reduce({ screen: 'login', role }, { type: 'recovery' });
  assert.deepEqual(recovery, { screen: 'recovery', role });
  assert.deepEqual(reduce(recovery, { type: 'enter' }), recovery);
  assert.deepEqual(reduce(recovery, { type: 'back' }), { screen: 'login', role });
 }
});
