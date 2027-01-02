"use client";
import { useState } from "react";
import { Icon } from "./Icon";
export type OperationSection =
  "Bookings" | "Verification" | "Payments" | "Support" | "Audit" | "Settings";
const bookings = [
  {
    id: "CC-DEMO-01",
    name: "Sample Customer A",
    cleaner: "Sample Cleaner A",
    area: "E1",
    state: "Awaiting response",
  },
  {
    id: "CC-DEMO-02",
    name: "Sample Customer B",
    cleaner: "Sample Cleaner B",
    area: "SW1",
    state: "Declined example",
  },
  {
    id: "CC-DEMO-03",
    name: "Sample Customer C",
    cleaner: "Sample Cleaner C",
    area: "E2",
    state: "Cancelled example",
  },
];
export function OperationsPreview({ section }: { section: OperationSection }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);
  const [review, setReview] = useState("Not assessed");
  const [events, setEvents] = useState<string[]>([]);
  const [support, setSupport] = useState(false);
  const [alerts, setAlerts] = useState(false);
  const record = (message: string) => setEvents([...events, message]);
  const booking = bookings.find((b) => b.id === selected);
  return (
    <section className="ops-preview" aria-label={`${section} preview`}>
      <div className="ops-caption">
        <span className="sample-pill">DESIGN PREVIEW</span>
        <p>
          Fictional records. Changes stay in this browser session and never
          update the API.
        </p>
      </div>
      {section === "Bookings" && (
        <>
          <div className="ops-toolbar">
            <div>
              <h2>Booking workspace</h2>
              <p className="muted">
                Follow requests without assigning work or overriding cleaner
                choice.
              </p>
            </div>
            <label>
              Status
              <select
                aria-label="Filter booking status"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setSelected(null);
                }}
              >
                {[
                  "All",
                  "Awaiting response",
                  "Declined example",
                  "Cancelled example",
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="ops-grid">
            {bookings
              .filter((b) => filter === "All" || b.state === filter)
              .map((b) => (
                <article className="ops-card" key={b.id}>
                  <span className="sample-pill">{b.state}</span>
                  <h3>{b.id}</h3>
                  <p>
                    {b.name} · {b.cleaner}
                  </p>
                  <p>{b.area} · Home cleaning · Fictional record</p>
                  <button onClick={() => setSelected(b.id)}>
                    Inspect {b.id}
                  </button>
                </article>
              ))}
          </div>
          {booking && (
            <article
              className="ops-card ops-detail"
              aria-label="Booking detail"
            >
              <h2>{booking.id} · Request details</h2>
              <dl>
                <dt>Scope</dt>
                <dd>Sample kitchen and bathroom clean · 3 hours</dd>
                <dt>Location</dt>
                <dd>
                  {booking.area} outward area only. No address or access
                  instructions.
                </dd>
                <dt>Progress</dt>
                <dd>Request · Cleaner response · Approved payment · Visit</dd>
              </dl>
              <p>
                No booking is confirmed. Operators cannot allocate this work or
                collect payment.
              </p>
              <button onClick={() => setSelected(null)}>
                Close booking detail
              </button>
            </article>
          )}
        </>
      )}
      {section === "Verification" && (
        <>
          <div className="ops-toolbar">
            <div>
              <h2>Profile review queue</h2>
              <p className="muted">
                Keep evidence status distinct from design simulations.
              </p>
            </div>
            <span className="sample-pill">1 sample · No evidence</span>
          </div>
          <div className="ops-split">
            <article className="ops-card">
              <Icon name="Verification" />
              <h3>Sample Cleaner A</h3>
              <p>Home cleaning · E1 / E2</p>
              <span className="sample-pill">Not assessed</span>
              <p>
                Independent rate and service area supplied as fictional
                examples.
              </p>
              <button onClick={() => setSelected("review")}>
                Open sample review
              </button>
            </article>
            <article className="ops-card">
              <h3>Evidence checklist</h3>
              <ul>
                {[
                  "Identity",
                  "Right to work",
                  "Relevant checks",
                  "Insurance",
                ].map((x) => (
                  <li key={x}>{x}: no evidence supplied</li>
                ))}
              </ul>
              <p>No uploads or real verification decisions are available.</p>
            </article>
          </div>
          {selected === "review" && (
            <article className="ops-card ops-detail">
              <h2>Review rehearsal</h2>
              <p>
                Choose a sample follow-up. This cannot approve a cleaner or
                change discovery.
              </p>
              <label>
                Example outcome
                <select
                  aria-label="Example review outcome"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                >
                  <option>Not assessed</option>
                  <option>Example: request more information</option>
                  <option>Example: specialist review needed</option>
                </select>
              </label>
              <button onClick={() => record(review)}>
                Record simulation locally
              </button>
              <p role="status">
                {events.length
                  ? `Latest local note: ${events.at(-1)}`
                  : "No simulated notes yet."}
              </p>
              <button
                className="ops-secondary"
                onClick={() => setSelected(null)}
              >
                Close review
              </button>
            </article>
          )}
        </>
      )}
      {section === "Payments" && (
        <>
          <div className="ops-toolbar">
            <div>
              <h2>Payment operations</h2>
              <p className="muted">Designing for traceable money movement.</p>
            </div>
            <span className="sample-pill">Integration unavailable</span>
          </div>
          <div className="ops-grid">
            {[
              ["Processed payments", "No transactions"],
              ["Provider payouts", "No payouts"],
              ["Refunds", "No refunds"],
            ].map(([title, value]) => (
              <article className="ops-card" key={title}>
                <Icon name="Payments" />
                <h3>{title}</h3>
                <strong>{value}</strong>
                <p>No real balance or financial totals.</p>
              </article>
            ))}
          </div>
          <article className="ops-card">
            <h3>Before payment actions can be enabled</h3>
            <ol>
              <li>Approved funds flow and provider setup.</li>
              <li>Accepted request and immutable price snapshot.</li>
              <li>
                Authenticated operations, signed webhooks and idempotency.
              </li>
              <li>Auditable refunds, reconciliation and payout records.</li>
            </ol>
            <p>
              No bank/card fields, refunds, transfers or exports are enabled.
            </p>
          </article>
        </>
      )}
      {section === "Support" && (
        <>
          <div className="ops-toolbar">
            <div>
              <h2>Support and concerns</h2>
              <p className="muted">
                A place to investigate fairly and keep a record.
              </p>
            </div>
          </div>
          <article className="ops-card">
            <span className="sample-pill">Fictional case</span>
            <h3>CASE-DEMO-01 · Booking question</h3>
            <p>Sample Customer asks how cleaner acceptance works.</p>
            <button onClick={() => setSupport(!support)}>
              {support ? "Close sample case" : "Open sample case"}
            </button>
          </article>
          {support && (
            <article className="ops-card ops-detail">
              <h2>Case overview</h2>
              <p>
                Example response: the chosen cleaner decides whether to accept.
                There are no acceptance quotas.
              </p>
              <p>
                No message is sent and no dispute, refund or sanction is
                created.
              </p>
              <button
                onClick={() => record("Sample support response reviewed")}
              >
                Mark example reviewed locally
              </button>
              <p role="status">
                {events.includes("Sample support response reviewed")
                  ? "Example reviewed in this session."
                  : "Awaiting design review."}
              </p>
            </article>
          )}
        </>
      )}
      {section === "Audit" && (
        <>
          <h2>Local simulation activity</h2>
          <p className="muted">
            A preview of audit presentation, not a secure or durable audit log.
          </p>
          <article className="ops-card">
            {events.length ? (
              <ol>
                {events.map((event, i) => (
                  <li key={i}>
                    <strong>Example {i + 1}</strong> · {event}
                  </li>
                ))}
              </ol>
            ) : (
              <>
                <Icon name="Verification" />
                <h3>No local simulation events</h3>
                <p>
                  Record a review or support simulation to see it here.
                  Reloading clears this list.
                </p>
              </>
            )}
          </article>
          <p>
            Server identity, timestamps, immutable storage and event permissions
            are pending.
          </p>
        </>
      )}
      {section === "Settings" && (
        <>
          <h2>Workspace settings</h2>
          <div className="ops-split">
            <article className="ops-card">
              <h3>Notification preview</h3>
              <label className="ops-check">
                <input
                  type="checkbox"
                  checked={alerts}
                  onChange={(e) => setAlerts(e.target.checked)}
                />{" "}
                Show sample booking alerts
              </label>
              <p>
                Local preference only. No email or push provider is connected.
              </p>
            </article>
            <article className="ops-card">
              <h3>Access and privacy</h3>
              <p>
                Authentication, operator roles, evidence access and retention
                settings are not configured.
              </p>
              <span className="sample-pill">No production access</span>
              <p>
                Real settings require server permissions and a recorded owner
                decision.
              </p>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
