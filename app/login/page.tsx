import PageHeader from '../../components/PageHeader';

export default function LoginPage() {
  return (
    <>
      <PageHeader
        title="Login"
        description="Separate login entry for public members and private admin access. Public users will sign in to view plan-based content. Admin signs in to access Edge Desk."
        tags={['Member access', 'Admin access ready']}
      />

      <div className="login-shell">
        <div className="login-wrap">
          <div className="card notice-card">
            <h2 style={{ marginBottom: 8 }}>Welcome to ProTrader Edge</h2>
            <p className="muted">
              This login screen is the bridge between the public app and the private Edge Desk. In the next step,
              Supabase Auth can power email login, passwordless links, admin role checks, and plan-based access.
            </p>

            <div className="grid grid-3" style={{ marginTop: 18 }}>
              <div className="card">
                <div className="small muted">Free</div>
                <div style={{ fontWeight: 700, marginTop: 6 }}>Delayed signals</div>
              </div>
              <div className="card">
                <div className="small muted">Premium</div>
                <div style={{ fontWeight: 700, marginTop: 6 }}>Full signal archive</div>
              </div>
              <div className="card">
                <div className="small muted">Admin</div>
                <div style={{ fontWeight: 700, marginTop: 6 }}>Edge Desk access</div>
              </div>
            </div>

            <div className="action-row">
              <a className="button primary" href="/payments">Go to payments</a>
              <a className="button ghost" href="/pricing">See plans</a>
            </div>
          </div>

          <div className="card form-card">
            <h2 style={{ marginBottom: 8 }}>Sign in</h2>
            <p className="muted">Simple starter form for member and admin login.</p>

            <div className="form-grid" style={{ marginTop: 18 }}>
              <div>
                <label>Email</label>
                <input placeholder="you@example.com" />
              </div>
              <div>
                <label>Password</label>
                <input placeholder="••••••••" type="password" />
              </div>
            </div>

            <div className="form-grid" style={{ marginTop: 14 }}>
              <div>
                <label>Access type</label>
                <select>
                  <option>Member login</option>
                  <option>Admin login</option>
                </select>
              </div>
              <div>
                <label>Plan preview</label>
                <select>
                  <option>Free</option>
                  <option>Standard</option>
                  <option>Premium</option>
                  <option>Edge Pro</option>
                </select>
              </div>
            </div>

            <div className="action-row" style={{ marginTop: 18 }}>
              <a className="button primary" href="/account">Sign in</a>
              <a className="button ghost" href="/admin">Admin preview</a>
            </div>

            <div className="card" style={{ marginTop: 18 }}>
              <div className="small muted">Next auth step</div>
              <div style={{ marginTop: 6 }}>
                Add Supabase email auth, magic links, password reset, admin role checks, and protected routes.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}