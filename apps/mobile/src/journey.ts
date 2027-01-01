import type { AccountScreen, PreviewRole } from './account-preview';

export type Journey = { screen: 'choose' } | { screen: 'entry' | AccountScreen | 'workspace'; role: PreviewRole };
export type JourneyEvent =
  | { type: 'choose'; role: PreviewRole }
  | { type: 'account'; screen: AccountScreen }
  | { type: 'enter' | 'guest' | 'back' };
export const initialJourney: Journey = { screen: 'choose' };

// Navigation isolation only. Real permissions must be enforced by the future API.
export function journeyReducer(state: Journey, event: JourneyEvent): Journey {
  if (event.type === 'choose') return state.screen === 'choose' ? { screen: 'entry', role: event.role } : state;
  if (state.screen === 'choose') return state;
  if (event.type === 'back') return state.screen === 'entry' ? initialJourney : { screen: 'entry', role: state.role };
  if (event.type === 'account' && state.screen !== 'workspace') return { screen: event.screen, role: state.role };
  if (event.type === 'guest' && state.screen === 'entry' && state.role === 'customer') return { screen: 'workspace', role: 'customer' };
  if (event.type === 'enter' && (state.screen === 'login' || state.screen === 'signup')) return { screen: 'workspace', role: state.role };
  return state;
}
