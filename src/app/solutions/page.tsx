import { DocsLink } from "@/components/docs-link";
import { Page } from "@/components/page";
export const metadata = {
  title: "Solutions",
  alternates: { canonical: "/solutions" },
};
const workflows = [
  [
    "Database extraction",
    "SQLite query → Arrow batches → CSV. Export selected records for downstream applications.",
  ],
  [
    "File delivery",
    "Project and rename source fields before publishing a CSV. Produce predictable column names for reporting.",
  ],
  [
    "Data quality",
    "Require non-null key fields and consistent schemas before publication. Prevent invalid batches replacing an existing output.",
  ],
];
export default function Solutions() {
  return (
    <Page
      title="Data engineering workflows"
      description="Practical workflows based on implemented engine capabilities."
    >
      <div className="list-panel">
        {workflows.map(([title, desc]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
      <DocsLink
        className="text-link"
        href="/docs/architecture/configuration-and-execution/"
      >
        See pipeline configuration
      </DocsLink>
    </Page>
  );
}
