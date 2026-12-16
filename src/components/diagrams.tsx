import {
  Database,
  FileText,
  Layers,
  ShieldCheck,
  Braces,
  ArrowRight,
  Terminal,
  GitBranch,
} from "lucide-react";
import { Logo } from "./brand";
export function FlowDiagram() {
  return (
    <figure
      className="flow"
      aria-label="SQLite or experimental ClickHouse source, Arrow extraction, transformation and validation in DataBridge, then atomic CSV publication"
    >
      <div className="flow-top">
        <span>
          <span className="live-dot" /> PIPELINE ARCHITECTURE
        </span>
        <span>CONFIG v1</span>
      </div>
      <div className="flow-canvas">
        <div className="flow-column">
          <span className="micro">SOURCE</span>
          <div className="flow-node">
            <Database size={20} />
            <div>
              <b>SQLite</b>
              <small>SQL query</small>
            </div>
          </div>
          <div className="flow-node muted-node">
            <Database size={20} />
            <div>
              <b>ClickHouse</b>
              <small>Experimental</small>
            </div>
          </div>
        </div>
        <div className="wire">
          <span />
        </div>
        <div className="engine">
          <div className="engine-brand">
            <Logo size={48} />
            <div>
              <b>DataBridge</b>
              <small>Execution engine</small>
            </div>
          </div>
          <div className="engine-stage">
            <Layers size={17} />
            Extract <span>Arrow</span>
          </div>
          <div className="engine-stage">
            <Braces size={17} />
            Transform <span>Schema</span>
          </div>
          <div className="engine-stage">
            <ShieldCheck size={17} />
            Validate <span>Quality</span>
          </div>
          <div className="engine-stage">
            <GitBranch size={17} />
            Publish <span>Atomic</span>
          </div>
        </div>
        <div className="wire">
          <span />
        </div>
        <div className="flow-column">
          <span className="micro">DESTINATION</span>
          <div className="flow-node">
            <FileText size={20} />
            <div>
              <b>CSV</b>
              <small>Staged output</small>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="flow-bottom">
        <span>
          <Layers size={15} /> Apache Arrow record batches
        </span>
        <span>LOCAL EXECUTION</span>
      </figcaption>
    </figure>
  );
}
const nodes = [
  {
    name: "YAML / CLI / SDK",
    detail: "Validated configuration and reusable public Pipeline interface.",
    icon: Terminal,
  },
  {
    name: "Pipeline runner",
    detail:
      "Coordinates extraction, transformations, validation and publication.",
    icon: GitBranch,
  },
  {
    name: "PyArrow batches",
    detail:
      "Columnar interchange with ordered projection and metadata-only renaming.",
    icon: Layers,
  },
  {
    name: "Quality gates",
    detail: "Rejects inconsistent schemas and nulls in required columns.",
    icon: ShieldCheck,
  },
  {
    name: "CSV publication",
    detail: "Staged destination is committed after successful source closure.",
    icon: FileText,
  },
];
export function ArchitectureDiagram() {
  return (
    <div className="architecture" aria-label="Implemented execution layers">
      {nodes.map((node, i) => (
        <div className="arch-item" key={node.name}>
          <div className="arch-icon">
            <node.icon size={20} />
          </div>
          <div>
            <b>{node.name}</b>
            <p>{node.detail}</p>
          </div>
          {i < nodes.length - 1 && (
            <ArrowRight className="arch-arrow" size={15} />
          )}
        </div>
      ))}
    </div>
  );
}
