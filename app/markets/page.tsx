import { PageHeader } from "@/components/PageHeader";
import { instruments } from "@/lib/data";

export default function MarketsPage() {
  const sections = [
    ["Indices", instruments.indices],
    ["Commodities", instruments.commodities],
    ["FX", instruments.fx],
    ["Crypto", instruments.crypto]
  ] as const;

  return (
    <>
      <PageHeader title="Markets" description="Simple public instrument list grouped into clean categories." />
      <div className="grid two">
        {sections.map(([title, items]) => (
          <div key={title} className="card">
            <div className="row"><strong>{title}</strong><span className="badge">{items.length} tracked</span></div>
            <div className="muted" style={{ marginTop: 12, lineHeight: 1.8 }}>
              {items.join(" • ")}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
