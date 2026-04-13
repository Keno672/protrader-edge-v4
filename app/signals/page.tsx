import { PageHeader } from "@/components/PageHeader";
import { featuredSignals } from "@/lib/data";

export default function SignalsPage() {
  return (
    <>
      <PageHeader title="Signals" description="Subscriber-facing signals only. No raw uploads, no draft data, no admin clutter." />
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Direction</th>
              <th>State</th>
              <th>Zone</th>
              <th>Invalidation</th>
              <th>Targets</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {featuredSignals.map((signal) => (
              <tr key={signal.symbol}>
                <td>{signal.symbol}</td>
                <td>{signal.direction}</td>
                <td>{signal.state}</td>
                <td>{signal.zone}</td>
                <td>{signal.invalidation}</td>
                <td>{signal.targets}</td>
                <td>{signal.score}/100</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
