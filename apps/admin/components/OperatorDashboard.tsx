'use client';

import { useMemo, useState } from 'react';
import { Icon } from './Icon';
import { CleanerProfileDetails } from './CleanerProfileDetails';
import type { CleanerSearchResponse } from '@cleancall/contracts';

type Props = { initialData: CleanerSearchResponse | null; error: string | null };

const navigation = ['Overview', 'Cleaners', 'Bookings', 'Verification', 'Payments', 'Settings'] as const;
type Section = typeof navigation[number];

export function OperatorDashboard({ initialData, error }: Props) {
  const [section, setSection] = useState<Section>('Overview');
  const [filter, setFilter] = useState('');
  const cleaners = initialData?.data || [];
  const visible = useMemo(() => cleaners.filter((person) =>
    (person.displayName + ' ' + person.headline + ' ' + person.serviceAreas.join(' '))
      .toLowerCase().includes(filter.toLowerCase().trim())
  ), [cleaners, filter]);

  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <aside className="sidebar" aria-label="Operator navigation">
        <div className="brand"><span className="brand-mark"><Icon name="brand" /></span><span>CleanCall<small>Operator Console</small></span></div>
        <div className="workspace-tag">WORKSPACE <strong>Development</strong></div>
        <p className="nav-label">OPERATIONS</p>
        <nav className="navigation" aria-label="Primary navigation">
          {navigation.map((name) =>
            <button type="button" key={name} onClick={() => setSection(name)} aria-current={section === name ? 'page' : undefined} className={section === name ? 'nav-item active' : 'nav-item'}>
              <span className="nav-icon"><Icon name={name} /></span>{name}
              {name !== 'Overview' && name !== 'Cleaners' && <span className="soon" aria-label="Not yet implemented">SOON</span>}
            </button>
          )}
        </nav>
        <div className="sidebar-footer"><span className="status-dot" /> Development environment<br /><small>No live customer data</small></div>
      </aside>
      <main className="main" id="main-content" tabIndex={-1}>
        <header className="topbar"><div><span className="breadcrumb">CleanCall / Operations / </span><strong>{section}</strong></div><span className="avatar" aria-label="Demo operator">CC</span></header>
        <div className="content">
          <div className="demo-warning" role="status"><strong>DEMO ENVIRONMENT</strong><span>Sample profiles only. Authentication, identity checks, payments and bookings are not active.</span></div>
          <div className="page-intro">
            <div><p className="eyebrow">OPERATIONS OVERVIEW</p><h1>{section === 'Overview' ? 'Good foundations. Better service.' : section}</h1><p className="muted">A reliable home for booking, cleaner onboarding and customer trust.</p></div>
            <span className="date-chip">● System preview · M1</span>
          </div>
          {error && <div className="error-panel" role="alert"><strong>API connection unavailable.</strong><p>{error}</p></div>}
          {(section === 'Overview' || section === 'Cleaners') ? (
            <>
              <section className="metrics" aria-label="Demo metrics">
                <div className="metric"><Icon name="Cleaners" /><span>Sample cleaner profiles</span><strong>{cleaners.length.toString().padStart(2, '0')}</strong><small>Mock records · not verified</small></div>
                <div className="metric"><Icon name="Bookings" /><span>Confirmed bookings</span><strong>—</strong><small>Not implemented yet</small></div>
                <div className="metric"><Icon name="Payments" /><span>Revenue processed</span><strong>—</strong><small>No payment integrations</small></div>
                <div className="metric accent-metric"><Icon name="sparkle" /><span>Engineering status</span><strong>M1</strong><small>Foundation in progress</small></div>
              </section>
              <section className="table-card" aria-labelledby="sample-cleaners-title">
                <div className="card-head"><div><p className="eyebrow">SAMPLE DIRECTORY</p><h2 id="sample-cleaners-title">Cleaner profiles</h2><p>Fictional data served by the CleanCall API.</p></div><label className="search-label">Filter profiles<input type="search" placeholder="Name, area, service…" value={filter} onChange={(event) => setFilter(event.target.value)} /></label></div>
                <div className="directory-status"><span role="status">{visible.length} of {cleaners.length} sample profiles shown</span>{filter && <button type="button" onClick={() => setFilter('')}>Clear filter</button>}</div>
                <div className="table-scroll"><table><thead><tr><th scope="col">PROFILE</th><th scope="col">COVERAGE</th><th scope="col">HOURLY RATE</th><th scope="col">STATUS</th></tr></thead><tbody>{visible.map((cleaner) => <tr key={cleaner.id}><td><div className="profile-cell"><span className="initial">{cleaner.displayName[0]}</span><div><CleanerProfileDetails cleaner={cleaner} /><small>{cleaner.headline}</small></div></div></td><td>{cleaner.serviceAreas.join(', ')}</td><td><strong>£{(cleaner.hourlyRatePence / 100).toFixed(2)}</strong></td><td><span className="sample-pill">Sample only</span></td></tr>)}{visible.length === 0 && <tr><td colSpan={4} className="empty">No sample profiles match this filter.</td></tr>}</tbody></table></div>
              </section>
            </>
          ) : <section className="empty-feature"><div className="feature-symbol"><Icon name={section} /></div><h2>{section} is planned for a later milestone</h2><p>We are building the engineering foundation first. No live financial, customer or verification records exist here.</p><button type="button" onClick={() => setSection('Overview')}>Back to overview</button></section>}
          <footer>© 2026 CleanCall · Built with privacy and independent cleaners in mind · Development preview</footer>
        </div>
      </main>
    </div>
  );
}
