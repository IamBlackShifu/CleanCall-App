import type { CleanerSummary } from '@cleancall/contracts';
import { formatGbp } from '@cleancall/contracts';

/** Native disclosure supports keyboard activation without modal focus trapping. */
export function CleanerProfileDetails({ cleaner }: { cleaner: CleanerSummary }) {
  return (
    <details className="profile-details">
      <summary>
        <strong>{cleaner.displayName}</strong>
        <span className="profile-details-hint">View sample profile</span>
      </summary>
      <div className="profile-details-body">
        <p className="sample-pill">Fictional profile — not verified or bookable</p>
        <dl>
          <dt>Service description</dt><dd>{cleaner.headline}</dd>
          <dt>Coverage areas</dt><dd>{cleaner.serviceAreas.join(', ')}</dd>
          <dt>Sample hourly rate</dt><dd>{formatGbp(cleaner.hourlyRatePence)} per hour</dd>
          <dt>Availability</dt><dd>Not provided in this preview</dd>
          <dt>Identity, right-to-work and DBS checks</dt><dd>No verification evidence in this preview</dd>
        </dl>
        <p className="profile-details-note">Cleaners choose their own rates, availability and whether to accept each request. Customers choose their cleaner.</p>
      </div>
    </details>
  );
}
