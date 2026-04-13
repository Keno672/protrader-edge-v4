import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { adminStats } from "@/lib/data";

export default function AdminPage() {
  return (
    <>
      <PageHeader title="Edge Desk" description="Private admin control room for uploads, drafts, publishing, news, and members." />
      <div className="grid stats">
        {adminStats.map((item) => (
          <div key={item.label} className="card">
            <div className="muted">{item.label}</div>
            <div className="kpi">{item.value}</div>
            <div className="small muted">{item.sub}</div>
          </div>
        ))}
      </div>
      <div className="grid two" style={{ marginTop: 16 }}>
        <div className="card">
          <strong>Workflow</strong>
          <ol className="muted" style={{ lineHeight: 1.8 }}>
            <li>Upload scan screenshot</li>
            <li>Upload chart screenshot</li>
            <li>Tag instrument, timeframe, direction</li>
            <li>Create draft signal</li>
            <li>Set visibility tier</li>
            <li>Publish to public app</li>
          </ol>
        </div>
        <div className="card">
          <strong>Admin sections</strong>
          <div className="ctaRow" style={{ marginTop: 12 }}>
            <Link className="button" href="/admin/uploads">Uploads</Link>
            <Link className="button" href="/admin/signals">Signals</Link>
            <Link className="button" href="/admin/news">News</Link>
            <Link className="button" href="/admin/performance">Performance</Link>
            <Link className="button" href="/admin/members">Members</Link>
          </div>
        </div>
      </div>
    </>
  );
}
