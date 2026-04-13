import { PageHeader } from "@/components/PageHeader";
import { plans } from "@/lib/data";

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing" description="Simple tiering: Free, Standard, Premium, Edge Pro." />
      <div className="planGrid">
        {plans.map((plan, idx) => (
          <div key={plan.name} className={`card plan ${idx === 2 ? "featured" : ""}`}>
            <div className="row"><strong>{plan.name}</strong><span className="badge">{plan.price}</span></div>
            <ul className="muted" style={{ paddingLeft: 18, lineHeight: 1.8 }}>
              {plan.access.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
