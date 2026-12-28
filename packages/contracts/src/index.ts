/**
 * Synthetic fixtures for M1 engineering demonstrations ONLY.
 * These people are fictional and do not represent approved or verified cleaners.
 */
export type CleanerSummary = {
  id: string;
  displayName: string;
  headline: string;
  serviceAreas: readonly string[];
  hourlyRatePence: number;
  demoOnly: true;
};

export type CleanerSearchResponse = {
  demo: true;
  count: number;
  data: CleanerSummary[];
};

export const DEMO_CLEANERS: readonly CleanerSummary[] = [
  { id: 'demo-01', displayName: 'Alex M.', headline: 'Home refresh and end-of-tenancy cleans', serviceAreas: ['E1', 'E2', 'EC1'], hourlyRatePence: 2000, demoOnly: true },
  { id: 'demo-02', displayName: 'Jordan P.', headline: 'Reliable home and office cleaning', serviceAreas: ['SW1', 'SW1A', 'SW3'], hourlyRatePence: 2400, demoOnly: true },
  { id: 'demo-03', displayName: 'Sam K.', headline: 'Flexible deep cleaning and regular visits', serviceAreas: ['E1', 'E3', 'E14'], hourlyRatePence: 2200, demoOnly: true }
];

export function parseUkPostcode(value?: string): string | undefined {
  const trimmed = value?.trim().toUpperCase().replace(/\s+/g, ' ');
  if (!trimmed) return undefined;
  // MVP demo accepts UK outward codes and complete postcodes; geography matching is stubbed.
  if (!/^[A-Z]{1,2}[0-9][A-Z0-9]?(?: [0-9][A-Z]{2}|[0-9][A-Z]{2})?$/.test(trimmed)) {
    throw new Error('Enter a valid UK postcode or outward code (for example E1 or SW1A 1AA).');
  }
  return trimmed.match(/^[A-Z]{1,2}[0-9][A-Z0-9]?/)?.[0];
}

export function searchDemoCleaners(postcode?: string): CleanerSearchResponse {
  const outward = parseUkPostcode(postcode);
  const data = outward ? DEMO_CLEANERS.filter((cleaner) => cleaner.serviceAreas.includes(outward)) : [...DEMO_CLEANERS];
  return { demo: true, count: data.length, data };
}

export function formatGbp(pence: number): string {
  if (!Number.isSafeInteger(pence) || pence < 0) throw new Error('Amount must be nonnegative integer pence.');
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(pence / 100);
}
