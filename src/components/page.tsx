export function Page({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="shell">
      <div className="page-intro">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="page-content">{children}</div>
    </div>
  );
}
