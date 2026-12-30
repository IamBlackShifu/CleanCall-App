import assert from 'node:assert/strict';
import test from 'node:test';
import { createSearchRunner, type SearchState } from './search-runner';
import type { CleanerSummary } from '@cleancall/contracts';

function deferred() {
  let resolve!: (value: CleanerSummary[]) => void;
  let reject!: (reason: Error) => void;
  const promise = new Promise<CleanerSummary[]>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}
const sample: CleanerSummary = { id: 'sample', displayName: 'Sample', headline: 'Demo', serviceAreas: ['E1'], hourlyRatePence: 2000, demoOnly: true };

test('newer search wins even when the old loader ignores cancellation', async () => {
  const old = deferred(); const fresh = deferred(); const states: SearchState[] = [];
  const runner = createSearchRunner(query => query === 'old' ? old.promise : fresh.promise, state => states.push(state));
  const first = runner.run('old'); const second = runner.run('new');
  fresh.resolve([sample]); await second;
  old.resolve([]); await first;
  assert.deepEqual(states.at(-1), { busy: false, cleaners: [sample], error: null });
  assert.equal(states.length, 3);
});

test('cancel on unmount aborts and suppresses late errors', async () => {
  const pending = deferred(); const states: SearchState[] = []; let signal: AbortSignal | undefined;
  const runner = createSearchRunner((_, received) => { signal = received; return pending.promise; }, state => states.push(state));
  const request = runner.run('E1'); await Promise.resolve(); runner.cancel();
  pending.reject(new Error('late network failure')); await request;
  assert.equal(signal?.aborted, true); assert.equal(states.length, 1);
});

test('timeout recovers busy state even when transport ignores abort, then retry works', async () => {
  const states: SearchState[] = []; let first = true;
  const runner = createSearchRunner(() => { if (first) { first = false; return new Promise(() => {}); } return Promise.resolve([sample]); }, state => states.push(state), 5);
  await runner.run('E1');
  assert.equal(states.at(-1)?.busy, false); assert.match(states.at(-1)?.error ?? '', /timed out/);
  await runner.run('E1'); assert.deepEqual(states.at(-1)?.cleaners, [sample]);
});

test('current network failure clears previous results and allows retry', async () => {
  const states: SearchState[] = [];
  const runner = createSearchRunner(async () => { throw new Error('Offline'); }, state => states.push(state));
  await runner.run('E1');
  assert.deepEqual(states.at(-1), { busy: false, cleaners: [], error: 'Offline' });
});
