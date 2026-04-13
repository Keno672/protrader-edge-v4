import { PageHeader } from "@/components/PageHeader";

export default function AdminUploadsPage() {
  return (
    <>
      <PageHeader title="Admin Uploads" description="Private storage for scan screenshots, chart screenshots, and notes." />
      <div className="card">
        <table className="table">
          <thead><tr><th>Time</th><th>Instrument</th><th>Type</th><th>Timeframe</th><th>Status</th><th>Note</th></tr></thead>
          <tbody>
            <tr><td>08:12</td><td>BTCUSD</td><td>Chart</td><td>H4</td><td>Ready</td><td>Pullback into support</td></tr>
            <tr><td>08:16</td><td>BTCUSD</td><td>Chart</td><td>M30</td><td>Ready</td><td>Trigger zone marked</td></tr>
            <tr><td>09:01</td><td>SPX500</td><td>Scan</td><td>M30</td><td>Watch</td><td>Needs cleaner reaction</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
