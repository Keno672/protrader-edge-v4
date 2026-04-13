import PageHeader from '../../components/PageHeader';

export default function PaymentsPage() {
  return (
    <>
      <PageHeader
        title="Payments"
        description="Starter payments page with fiat and crypto paths. Public users can choose a subscription plan, then pay by card, Apple Pay, bank transfer, or supported crypto."
        tags={['Fiat + crypto ready', 'Member checkout flow']}
      />

      <div className="payments-grid">
        <div className="card">
          <h2 style={{ marginBottom: 8 }}>Choose your plan</h2>
          <div className="plans-grid" style={{ gridTemplateColumns: 'repeat(2,1fr)', marginTop: 16 }}>
            <div className="card plan-card">
              <div className="topline"><strong>Standard</strong><span className="price-tag">€19/mo</span></div>
              <ul className="feature-list">
                <li>Live major market signals</li>
                <li>Crypto majors + indices + gold</li>
                <li>Basic chart notes</li>
              </ul>
            </div>
            <div className="card plan-card highlight">
              <div className="topline"><strong>Premium</strong><span className="price-tag">€49/mo</span></div>
              <ul className="feature-list">
                <li>Full market list</li>
                <li>Confidence scores</li>
                <li>Performance archive</li>
                <li>Education hub</li>
              </ul>
            </div>
            <div className="card plan-card">
              <div className="topline"><strong>Edge Pro</strong><span className="price-tag">€99/mo</span></div>
              <ul className="feature-list">
                <li>Intraday updates</li>
                <li>Priority alerts</li>
                <li>Deeper market notes</li>
                <li>Best-of-day focus</li>
              </ul>
            </div>
            <div className="card plan-card">
              <div className="topline"><strong>Annual Premium</strong><span className="price-tag">€490/yr</span></div>
              <ul className="feature-list">
                <li>Discounted annual billing</li>
                <li>Premium access</li>
                <li>Member dashboard</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: 8 }}>Payment methods</h2>

          <div className="pay-option">
            <div className="topline"><strong>Fiat checkout</strong><span className="badge">Recommended</span></div>
            <p className="muted">Use Stripe later for card, Apple Pay, Google Pay, and recurring subscriptions.</p>
            <ul className="feature-list">
              <li>Card payments</li>
              <li>Apple Pay / Google Pay</li>
              <li>Recurring monthly billing</li>
              <li>Automatic invoice emails</li>
            </ul>
            <div className="action-row">
              <a className="button primary" href="/login">Pay by card</a>
              <a className="button ghost" href="/account">Bank transfer setup</a>
            </div>
          </div>

          <div className="pay-option">
            <div className="topline"><strong>Crypto checkout</strong><span className="badge">Optional</span></div>
            <p className="muted">
              Support crypto-native users with manual or automated wallet settlement for subscriptions.
            </p>
            <ul className="feature-list">
              <li>BTC</li>
              <li>ETH</li>
              <li>USDT / USDC</li>
              <li>SOL</li>
            </ul>

            <div className="small muted" style={{ marginTop: 12 }}>Example receiving wallet</div>
            <div className="crypto-address">
              0x8f5d4cA97fC91A6D2D7A1A1c8B8e17A5b4D1E0AA
            </div>

            <div className="action-row">
              <a className="button primary" href="/login">I paid with crypto</a>
              <a className="button ghost" href="/pricing">Compare plans</a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>Fiat ideas</h3>
          <ul className="feature-list">
            <li>Monthly Standard / Premium / Edge Pro</li>
            <li>Annual discount plans</li>
            <li>7-day trial before billing</li>
          </ul>
        </div>
        <div className="card">
          <h3>Crypto ideas</h3>
          <ul className="feature-list">
            <li>Manual subscription verification first</li>
            <li>Stablecoin discount for annual plans</li>
            <li>Wallet-based VIP access later</li>
          </ul>
        </div>
        <div className="card">
          <h3>Next payment step</h3>
          <ul className="feature-list">
            <li>Stripe for fiat</li>
            <li>Coinbase Commerce or equivalent for crypto</li>
            <li>Plan-based entitlements after payment</li>
          </ul>
        </div>
      </div>
    </>
  );
}