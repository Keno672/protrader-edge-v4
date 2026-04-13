import { PageHeader } from "@/components/PageHeader";

export default function AdminNewsPage() {
  return (
    <>
      <PageHeader title="Admin News" description="Add market notes, urgency, linked instruments, and plan visibility." />
      <div className="grid two">
        <div className="card"><strong>News manager</strong><p className="muted">Headline, summary, category, linked instruments, urgency, visibility tier.</p></div>
        <div className="card"><strong>Use case</strong><p className="muted">Macro headlines, crypto flows, ETF news, oil risk, and session-level notes.</p></div>
      </div>
    </>
  );
}
