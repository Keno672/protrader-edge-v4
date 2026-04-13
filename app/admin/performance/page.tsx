import { PageHeader } from "@/components/PageHeader";

export default function AdminPerformancePage() {
  return (
    <>
      <PageHeader title="Admin Performance" description="Mark signal outcomes, review grades, and build a credible track record." />
      <div className="card">
        <table className="table">
          <thead><tr><th>Date</th><th>Instrument</th><th>Direction</th><th>Grade</th><th>Result</th><th>Comment</th></tr></thead>
          <tbody>
            <tr><td>13 Apr</td><td>BTCUSD</td><td>Buy</td><td>A</td><td>TP1 hit</td><td>Strong structure and confluence</td></tr>
            <tr><td>13 Apr</td><td>XAUUSD</td><td>Sell</td><td>B</td><td>Partial</td><td>Reaction worked but faded quickly</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
