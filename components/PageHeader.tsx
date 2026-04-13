export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="topbar">
      <div className="title">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="ctaRow">
        <span className="pill">Mobile-first</span>
        <span className="pill">Role-based access ready</span>
      </div>
    </div>
  );
}
