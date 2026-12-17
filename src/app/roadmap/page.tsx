import { Page } from "@/components/page";
import { docsRepo } from "@/lib/product";
export const metadata = {
  title: "Roadmap",
  alternates: { canonical: "/roadmap" },
};
export default function Roadmap() {
  return (
    <Page
      title="Roadmap"
      description="Development priorities, not release commitments."
    >
      <div className="list-panel">
        {[
          [
            "Engine foundation",
            "Implemented",
            "Configuration, SQLite, transformations, quality checks, CSV, CLI and Python SDK.",
          ],
          [
            "Connectivity",
            "In development",
            "Experimental ClickHouse support and additional database and file adapters.",
          ],
          [
            "Processing and reliability",
            "Planned",
            "More transformations, metadata, incremental execution, recovery and scheduling.",
          ],
          [
            "Console and managed execution",
            "Planned",
            "Operations Console and the managed Bridgehouse platform.",
          ],
        ].map(([title, status, desc]) => (
          <article key={title}>
            <span className="status">{status}</span>
            <h3 style={{ marginTop: 12 }}>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
      <a
        className="text-link"
        href={docsRepo + "/blob/main/project/roadmap.md"}
      >
        Project roadmap on GitHub
      </a>
    </Page>
  );
}
