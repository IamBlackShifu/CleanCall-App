import { brandLayers, iconPaths, type IconName as SharedIconName } from '@cleancall/design';

type IconName = 'Overview' | 'Cleaners' | 'Bookings' | 'Verification' | 'Payments' | 'Settings' | 'Support' | 'Audit' | 'sparkle' | 'brand' | 'home' | 'office' | 'search';
const names: Record<IconName, SharedIconName> = {
  Overview: 'overview', Cleaners: 'spray', Bookings: 'calendar', Verification: 'review',
  Payments: 'payments', Settings: 'settings', Support: 'info', Audit: 'review', sparkle: 'sparkle', brand: 'brand', home: 'home', office: 'office', search: 'search'
};
/** Decorative icons accompany visible labels; a review icon is not verification evidence. */
export function Icon({ name }: { name: IconName }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{name === 'brand' ? brandLayers.map((layer, index) => <path key={index} {...layer} />) : <path d={iconPaths[names[name]]} />}</svg>;
}
