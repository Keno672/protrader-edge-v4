import { PageHeader } from "@/components/PageHeader";

export default function AdminSignalsPage() {
  return (
    <>
      <PageHeader title="Admin Signals" description="Create, edit, grade, and publish signals by subscription tier." />
      <div className="card">
        <table className="table">
          <thead><tr><th>Instrument</th><th>Status</th><th>Grade</th><th>Visibility</th><th>State</th></tr></thead>
          <tbody>
            <tr><td>BTCUSD</td><td>Published</td><td>A</td><td>Premium+</td><td>Bullish pullback</td></tr>
            <tr><td>SPX500</td><td>Draft</td><td>B+</td><td>Standard+</td><td>Range to bullish</td></tr>
            <tr><td>XAUUSD</td><td>Watch</td><td>B</td><td>Premium+</td><td>Fade only</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
