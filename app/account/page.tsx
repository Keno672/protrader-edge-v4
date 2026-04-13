import { PageHeader } from "@/components/PageHeader";

export default function AccountPage() {
  return (
    <>
      <PageHeader title="Account" description="Plan, renewal, alerts, billing, and saved watchlist all live here." />
      <div className="grid two">
        <div className="card">
          <strong>Current plan</strong>
          <p className="muted">Premium</p>
          <table className="table">
            <tbody>
              <tr><td>Renewal date</td><td>30 April 2026</td></tr>
              <tr><td>Notifications</td><td>Enabled</td></tr>
              <tr><td>Saved watchlist</td><td>BTC, SPX, Gold</td></tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <strong>Upgrade path</strong>
          <p className="muted">Edge Pro unlocks intraday updates and priority alerts.</p>
        </div>
      </div>
    </>
  );
}
