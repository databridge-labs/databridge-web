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
            "Available",
            "Completed 16 Dec 2026: SQLite-to-CSV pipeline execution, CLI and Python SDK.",
          ],
          [
            "Connectivity",
            "Experimental",
            "ClickHouse source adapter added 16 Dec 2026; live-server verification is not established.",
          ],
          [
            "Additional connectivity",
            "Planned",
            "More database, warehouse, API and file adapters.",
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
