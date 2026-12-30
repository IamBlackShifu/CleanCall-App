import type { CleanerSummary } from '@cleancall/contracts';

export type SearchState = { busy: boolean; cleaners: CleanerSummary[]; error: string | null };
export type SearchLoader = (query: string, signal: AbortSignal) => Promise<CleanerSummary[]>;

/** Only the latest request may publish; cancellation also invalidates ignored aborts. */
export function createSearchRunner(load: SearchLoader, publish: (state: SearchState) => void, timeoutMs = 8000) {
  let generation = 0;
  let controller: AbortController | undefined;
  let cancelPending: (() => void) | undefined;
  function cancel() {
    generation++;
    controller?.abort();
    cancelPending?.();
    controller = undefined;
    cancelPending = undefined;
  }
  async function run(query: string) {
    cancel();
    const current = generation;
    const request = new AbortController();
    controller = request;
    publish({ busy: true, cleaners: [], error: null });
    let timer: ReturnType<typeof setTimeout> | undefined;
    const deadline = new Promise<never>((_, reject) => {
      cancelPending = () => reject(new Error('Search cancelled.'));
      timer = setTimeout(() => {
        reject(new Error('Search timed out. Please try again.'));
        request.abort();
      }, timeoutMs);
    });
    try {
      const cleaners = await Promise.race([Promise.resolve().then(() => load(query, request.signal)), deadline]);
      if (current === generation) publish({ busy: false, cleaners, error: null });
    } catch (error) {
      if (current === generation) publish({ busy: false, cleaners: [], error: error instanceof Error ? error.message : 'Could not connect to the demo API.' });
    } finally {
      clearTimeout(timer);
      if (current === generation) {
        controller = undefined;
        cancelPending = undefined;
      }
    }
  }
  return { run, cancel };
}
