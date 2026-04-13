import Link from "next/link";

const publicLinks = [
  ["/", "Home"],
  ["/signals", "Signals"],
  ["/markets", "Markets"],
  ["/learn", "Learn"],
  ["/account", "Account"],
  ["/pricing", "Pricing"]
] as const;

const adminLinks = [
  ["/admin", "Edge Desk"],
  ["/admin/uploads", "Uploads"],
  ["/admin/signals", "Signals"],
  ["/admin/news", "News"],
  ["/admin/performance", "Performance"],
  ["/admin/members", "Members"]
] as const;

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brandMark">P</div>
        <div>
          <h1>ProTrader Edge</h1>
          <p>Signals, Structure, and Market Intelligence</p>
        </div>
      </div>

      <div className="navGroup">
        {publicLinks.map(([href, label]) => (
          <Link key={href} href={href} className="navItem">
            {label}
          </Link>
        ))}
      </div>

      <div className="navGroup" style={{ marginTop: 22 }}>
        <div className="small muted" style={{ padding: "0 4px" }}>Admin</div>
        {adminLinks.map(([href, label]) => (
          <Link key={href} href={href} className="navItem">
            {label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
