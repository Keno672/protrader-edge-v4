import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { featuredSignals, plans } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <PageHeader title="Public App" description="Clean subscriber view with simple market state, signals, and plan tiers." />

      <section className="hero splitHero">
        <div>
          <h3 style={{ marginTop: 0, fontSize: 28 }}>ProTrader Edge</h3>
          <p className="muted" style={{ lineHeight: 1.6 }}>
            A cleaner product split: public users see signals, market context, and education. Admin runs the workflow privately through Edge Desk.
          </p>
          <div className="ctaRow" style={{ marginTop: 16 }}>
            <Link href="/signals" className="button primary">View Signals</Link>
            <Link href="/pricing" className="button">See Plans</Link>
            <Link href="/admin" className="button">Open Edge Desk</Link>
          </div>
        </div>
        <div className="card">
          <div className="row"><strong>Today’s focus</strong><span className="badge">Risk-on to selective</span></div>
          <table className="table" style={{ marginTop: 8 }}>
            <tbody>
              <tr><td>Featured markets</td><td>BTC, SPX, Gold, ETH</td></tr>
              <tr><td>Best use</td><td>Structured pullbacks, not chasing</td></tr>
              <tr><td>App split</td><td>Public app + admin Edge Desk</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid three" style={{ marginTop: 16 }}>
        {featuredSignals.map((signal) => (
          <div key={signal.symbol} className="card">
            <div className="row">
              <strong>{signal.symbol}</strong>
              <span className="badge">{signal.state}</span>
            </div>
            <p className="muted small">{signal.note}</p>
            <div className="score"><span style={{ width: `${signal.score}%` }} /></div>
            <div className="levels" style={{ marginTop: 12 }}>
              <div className="level"><div className="small muted">Zone</div><strong>{signal.zone}</strong></div>
              <div className="level"><div className="small muted">Invalidation</div><strong>{signal.invalidation}</strong></div>
              <div className="level"><div className="small muted">Targets</div><strong>{signal.targets}</strong></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid planGrid" style={{ marginTop: 16 }}>
        {plans.map((plan, idx) => (
          <div key={plan.name} className={`card plan ${idx === 2 ? "featured" : ""}`}>
            <div className="row">
              <strong>{plan.name}</strong>
              <span className="badge">{plan.price}</span>
            </div>
            <ul className="muted" style={{ paddingLeft: 18, lineHeight: 1.7 }}>
              {plan.access.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
