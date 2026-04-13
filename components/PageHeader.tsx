type PageHeaderProps = {
  title: string;
  description: string;
  tags?: string[];
};

export default function PageHeader({ title, description, tags = [] }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="header-tags">
        {tags.map((tag) => (
          <span key={tag} className="header-tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}