import PageHeader from '../../components/PageHeader';

export default function AccountPage() {
  return (
    <>
      <PageHeader
        title="Account"
        description="Plan, renewal, alerts, billing, saved watchlist, and linked payment methods live here."
        tags={['Member account', 'Billing ready']}
      />
      <div className="grid grid-2">
        <div className="card table-card">
          <h2 style={{ marginBottom: 14 }}>Current plan</h2>
          <table className="data-table">
            <tbody>
              <tr><th>Current plan</th><td>Premium</td></tr>
              <tr><th>Renewal date</th><td>30 April 2026</td></tr>
              <tr><th>Notifications</th><td>Enabled</td></tr>
              <tr><th>Saved watchlist</th><td>BTC, SPX, Gold</td></tr>
              <tr><th>Payment method</th><td>Card ending 4242</td></tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2 style={{ marginBottom: 10 }}>Upgrade path</h2>
          <p className="muted">Edge Pro unlocks intraday updates and priority alerts.</p>
          <div className="action-row">
            <a className="button primary" href="/payments">Manage payments</a>
            <a className="button ghost" href="/pricing">Compare plans</a>
          </div>
        </div>
      </div>
    </>
  );
}