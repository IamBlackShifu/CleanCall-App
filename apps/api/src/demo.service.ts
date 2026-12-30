import { searchDemoCleaners, type CleanerSearchResponse } from '@cleancall/contracts';

/** Never use synthetic M1 endpoints for production bookings or verification. */
export function findDemoCleaners(postcode?: unknown): CleanerSearchResponse {
  return searchDemoCleaners(postcode);
}
