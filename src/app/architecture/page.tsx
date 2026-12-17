import { DocsLink } from "@/components/docs-link";
import { Page } from "@/components/page";
import { ArchitectureDiagram, FlowDiagram } from "@/components/diagrams";
export const metadata = {
  title: "Architecture",
  alternates: { canonical: "/architecture" },
};
export default function Architecture() {
  return (
    <Page
      title="Engine architecture"
      description="A Python control layer coordinates Arrow record batches through explicit stages."
    >
      <FlowDiagram />
      <ArchitectureDiagram />
      <div className="prose">
        <h2>Data interchange</h2>
        <p>
          PyArrow record batches provide the shared interface between source
          connectors and transformation, validation and destination stages.
        </p>
        <h2>Publication semantics</h2>
        <p>
          The runner stages CSV output, closes the source, then publishes. A
          later quality failure prevents replacement of existing output.
        </p>
        <h2>Design references</h2>
        <p>
          <DocsLink href="/docs/architecture/system-design/">
            Read the project architecture and design documents
          </DocsLink>
          . These include planned components and should not be mistaken for
          current functionality.
        </p>
      </div>
    </Page>
  );
}
