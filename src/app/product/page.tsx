import { DocsLink } from "@/components/docs-link";
import { Page } from "@/components/page";
import { ArchitectureDiagram } from "@/components/diagrams";
export const metadata = {
  title: "DataBridge Engine",
  alternates: { canonical: "/product" },
};
export default function Product() {
  return (
    <Page
      title="DataBridge Engine"
      description="An open-source, local-first data integration and execution engine."
    >
      <ArchitectureDiagram />
      <div className="prose">
        <h2>Available</h2>
        <ul>
          <li>
            Validated versioned YAML configuration and environment references.
          </li>
          <li>SQLite extraction and CSV delivery.</li>
          <li>
            Arrow column projection, renaming and schema consistency checks.
          </li>
          <li>
            Required-column completeness validation and staged CSV publication.
          </li>
          <li>CLI execution and reusable Python Pipeline SDK.</li>
        </ul>
        <h2>Experimental</h2>
        <p>
          ClickHouse extraction requires the optional driver. Live-server
          verification is not established.
        </p>
        <h2>Planned</h2>
        <p>
          Additional connectors, scheduling, the operations console and
          Bridgehouse. The engine is in early development.
        </p>
        <DocsLink href="/docs/">Get started</DocsLink>
      </div>
    </Page>
  );
}
