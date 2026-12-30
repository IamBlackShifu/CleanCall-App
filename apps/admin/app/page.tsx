import { parseCleanerSearchResponse, type CleanerSearchResponse } from '@cleancall/contracts';
import { OperatorDashboard } from '../components/OperatorDashboard';

export const dynamic = 'force-dynamic';

async function fetchDemoData(): Promise<{ data: CleanerSearchResponse | null; error: string | null }> {
  try {
    const baseUrl = process.env.API_BASE_URL || 'http://localhost:4000';
    const response = await fetch(baseUrl + '/v1/demo/cleaners', { cache: 'no-store', signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error('The demo API returned HTTP ' + response.status);
    const json = parseCleanerSearchResponse(await response.json());
    return { data: json, error: null };
  } catch {
    return { data: null, error: 'Sample profiles could not be loaded. Check that the demo API is running and returning a valid response.' };
  }
}

export default async function Home() {
  const state = await fetchDemoData();
  return <OperatorDashboard initialData={state.data} error={state.error} />;
}
