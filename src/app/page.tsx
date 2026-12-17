import { DocsLink } from "@/components/docs-link";
import Link from "next/link";
import Image from "next/image";
import {
  Github,
  Terminal,
  ShieldCheck,
  FileSpreadsheet,
  Cloud,
  GitFork,
  Star,
  Check,
  Braces,
  Container,
  ArrowRight,
  Database,
  Files,
  Plug,
  Warehouse,
  Download,
  Upload,
} from "lucide-react";
import { DeveloperTabs } from "@/components/code";
import { demo, integrations, repo, origin } from "@/lib/product";
import { github, type RepoMetadata } from "@/lib/github";
import { highlight } from "@/lib/highlight";
import "./home.css";

export const metadata = { alternates: { canonical: origin } };

function PipelineVisual() {
  return (
    <figure
      className="db-blueprint"
      aria-label="DataBridge connector vision: multiple source categories, one execution engine, and multiple destination categories."
    >
      <div className="db-blueprint-top">
        <span>
          <i /> Pipeline architecture
        </span>
        <code>pipeline.yaml</code>
      </div>
      <div className="db-flow-lanes">
        <span>Sources</span>
        <span>Execution engine</span>
        <span>Destinations</span>
      </div>
      <div className="db-flow">
        <div className="db-flow-endpoint">
          <div className="db-endpoint-icon">
            <Database size={22} strokeWidth={1.6} />
            <span>Databases</span>
          </div>
          <div className="db-endpoint-icon">
            <Files size={22} strokeWidth={1.6} />
            <span>Files</span>
          </div>
          <div className="db-endpoint-icon">
            <Plug size={22} strokeWidth={1.6} />
            <span>APIs</span>
          </div>
        </div>
        <div className="db-flow-wire">
          <i />
        </div>
        <div className="db-engine">
          <div className="db-engine-head">
            <Image src="/brand/logo.png" alt="" width={29} height={29} />
            <strong>DataBridge</strong>
          </div>
          <div className="db-engine-stack">
            <div>
              <span>
                <Download size={16} /> Extract
              </span>
            </div>
            <div>
              <span>
                <Braces size={16} /> Transform
              </span>
            </div>
            <div>
              <span>
                <ShieldCheck size={16} /> Validate
              </span>
            </div>
            <div>
              <span>
                <Upload size={16} /> Deliver
              </span>
            </div>
          </div>
          <div className="db-engine-foot">
            <i /> Arrow record batches
          </div>
        </div>
        <div className="db-flow-wire">
          <i />
        </div>
        <div className="db-flow-endpoint">
          <div className="db-endpoint-icon">
            <Database size={22} strokeWidth={1.6} />
            <span>Databases</span>
          </div>
          <div className="db-endpoint-icon">
            <Warehouse size={22} strokeWidth={1.6} />
            <span>Warehouses</span>
          </div>
          <div className="db-endpoint-icon">
            <Files size={22} strokeWidth={1.6} />
            <span>Files</span>
          </div>
        </div>
      </div>
      <div className="db-blueprint-bottom">
        <div>
          <span>Input schema</span>
          <code>
            id <b>int64</b>
          </code>
          <code>
            name <b>string</b>
          </code>
        </div>
        <div className="db-schema-arrow">
          <ArrowRight size={21} />
        </div>
        <div>
          <span>Output schema</span>
          <code>
            customer_id <b>int64</b>
          </code>
          <code>
            name <b>string</b>
          </code>
        </div>
        <div className="db-validation">
          <ShieldCheck size={19} />
          <span>Required columns checked before write</span>
        </div>
      </div>
      <figcaption>
        Connector vision ·{" "}
        <Link href="/integrations">Available integrations</Link>
      </figcaption>
    </figure>
  );
}

export default async function Home() {
  const [examples, info] = await Promise.all([
    Promise.all(
      demo.map(async (e) => ({ ...e, html: await highlight(e.code, e.lang) })),
    ),
    github<RepoMetadata>(),
  ]);
  return (
    <div className="db-home">
      <section className="db-hero">
        <div className="shell db-hero-inner">
          <div className="db-hero-copy">
            <h1>
              Data pipelines.
              <br />
              <em>Built as code.</em>
            </h1>
            <p className="db-lead">
              Move, transform and validate data with a Python-native engine.
              Build reproducible pipelines that run on your infrastructure.
            </p>
            <div className="actions">
              <DocsLink href="/docs/" className="btn primary">
                Get started
              </DocsLink>
              <a href={repo} className="btn secondary">
                <Github size={19} /> GitHub
              </a>
            </div>
            <div className="db-hero-note">
              Apache 2.0 license <span /> Early development
            </div>
          </div>
          <PipelineVisual />
        </div>
        <section className="shell db-stack" aria-labelledby="ecosystem-heading">
          <h2 id="ecosystem-heading">Building for the modern data ecosystem</h2>
          <ul className="db-stack-logos">
            {[
              ["aws", "Amazon Web Services (AWS)"],
              ["azure", "Microsoft Azure"],
              ["google-cloud", "Google Cloud (GCP)"],
              ["databricks", "Databricks"],
              ["snowflake", "Snowflake"],
              ["clickhouse", "ClickHouse"],
              ["fabric", "Microsoft Fabric"],
              ["bigquery", "Google BigQuery"],
              ["redshift", "Amazon Redshift"],
              ["postgresql", "PostgreSQL"],
              ["mysql", "MySQL"],
              ["sql-server", "Microsoft SQL Server"],
              ["oracle", "Oracle Database"],
              ["mongodb", "MongoDB"],
              ["sqlite", "SQLite"],
              ["duckdb", "DuckDB"],
              ["s3", "Amazon S3"],
              ["azure-blob", "Azure Blob Storage"],
              ["google-cloud-storage", "Google Cloud Storage"],
              ["parquet", "Apache Parquet"],
              ["csv", "CSV"],
              ["json", "JSON"],
              ["excel", "Microsoft Excel"],
            ].map(([slug, name]) => (
              <li key={slug}>
                <Image
                  src={`/ecosystem/${slug}.svg`}
                  width={32}
                  height={32}
                  alt=""
                />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section className="db-capabilities" id="capabilities">
        <div className="shell">
          <div className="db-section-heading">
            <div>
              <p className="db-kicker">The DataBridge engine</p>
              <h2>
                Make data movement
                <br />
                part of your codebase.
              </h2>
            </div>
            <p>
              Define the entire path from source to destination in one
              configuration. Each stage has a clear responsibility, so pipelines
              are easier to understand, test and maintain.
            </p>
          </div>
          <div className="db-cap-layout">
            <article className="db-cap-main">
              <div className="db-batch-art" aria-hidden="true">
                <div className="db-batch-table db-batch-back">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
                <div className="db-batch-table db-batch-mid">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
                <div className="db-batch-table db-batch-front">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
                <div className="db-batch-caption">
                  <span /> Arrow record batches
                </div>
              </div>
              <div className="db-cap-main-copy">
                <h3>Stream data in batches.</h3>
                <p>
                  Apache Arrow is the common data format across execution
                  stages. Process SQLite query results in configurable batches
                  instead of building a single in-memory table.
                </p>
                <Link className="db-inline-link" href="/architecture">
                  Explore the architecture <ArrowRight size={17} />
                </Link>
              </div>
            </article>
            <div className="db-cap-list">
              <article>
                <div className="db-cap-icon">
                  <Braces size={24} />
                </div>
                <div>
                  <h3>Transform with intent.</h3>
                  <p>
                    Project and rename columns using explicit pipeline
                    configuration.
                  </p>
                </div>
              </article>
              <article>
                <div className="db-cap-icon">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3>Validate before delivery.</h3>
                  <p>
                    Enforce required non-null columns and schema consistency
                    before publishing results.
                  </p>
                </div>
              </article>
              <article>
                <div className="db-cap-icon">
                  <FileSpreadsheet size={24} />
                </div>
                <div>
                  <h3>Publish with confidence.</h3>
                  <p>
                    Stage CSV output and publish it atomically only after
                    successful execution.
                  </p>
                </div>
              </article>
              <Link className="db-inline-link" href="/product">
                Explore the engine <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="db-developer">
        <div className="shell db-dev-layout">
          <div className="db-dev-copy">
            <p className="db-kicker">Developer experience</p>
            <h2>
              From configuration
              <br />
              to execution.
            </h2>
            <p>
              Keep pipeline definitions in version control. Validate and execute
              them from a terminal or call the same engine directly from Python.
            </p>
            <ul>
              <li>
                <Check size={19} /> Declarative YAML definitions
              </li>
              <li>
                <Check size={19} /> CLI validation and execution
              </li>
              <li>
                <Check size={19} /> Reusable Python Pipeline interface
              </li>
            </ul>
            <DocsLink href="/docs/" className="btn secondary">
              Read the documentation
            </DocsLink>
          </div>
          <DeveloperTabs examples={examples} />
        </div>
      </section>

      <section className="db-connectivity">
        <div className="shell">
          <div className="db-section-heading">
            <div>
              <p className="db-kicker">Connectors</p>
              <h2>Connect your data.</h2>
            </div>
            <Link className="btn secondary" href="/integrations">
              Browse integrations
            </Link>
          </div>
          <div className="db-connector-grid">
            {integrations.map((item) => (
              <Link
                key={item.slug}
                href={`/integrations/${item.slug}`}
                className="db-connector"
              >
                <div className="db-connector-top">
                  {item.slug === "csv" ? (
                    <FileSpreadsheet size={34} strokeWidth={1.5} />
                  ) : (
                    <Image
                      src={`/integrations/${item.slug}.svg`}
                      width={34}
                      height={34}
                      alt=""
                    />
                  )}
                  <span>{item.direction}</span>
                </div>
                <h3>{item.name}</h3>
                <p>
                  {item.slug === "clickhouse"
                    ? "Experimental Arrow streaming source."
                    : item.slug === "sqlite"
                      ? "Extract query results as Arrow batches."
                      : "Atomically publish batch output to files."}
                </p>
                <div className="db-connector-bottom">
                  <span
                    className={
                      item.status === "Available" ? "db-available" : ""
                    }
                  >
                    {item.status}
                  </span>
                  <ArrowRight size={19} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="db-deployment">
        <div className="shell">
          <div className="db-section-heading">
            <div>
              <p className="db-kicker">Deployment</p>
              <h2>
                Your infrastructure.
                <br />
                Your execution.
              </h2>
            </div>
            <p>
              Start with the open-source engine today. A managed DataBridge
              experience is on the roadmap.
            </p>
          </div>
          <div className="db-deploy-grid">
            <article className="db-oss">
              <div className="db-deployment-icon">
                <Terminal size={30} strokeWidth={1.5} />
                <span>Available today</span>
              </div>
              <h3>DataBridge OSS</h3>
              <p>
                Run pipelines in your own Python environment without a mandatory
                control plane.
              </p>
              <div className="db-deploy-detail">
                <Container size={20} /> Docker-based development environment
              </div>
              <DocsLink className="btn primary" href="/docs/">
                Get started
              </DocsLink>
            </article>
            <article className="db-cloud">
              <div className="db-deployment-icon">
                <Cloud size={32} strokeWidth={1.5} />
                <span>Planned</span>
              </div>
              <h3>DataBridge Cloud</h3>
              <p>
                A future managed platform for pipeline scheduling, monitoring
                and team workspaces.
              </p>
              <Link className="btn secondary" href="/cloud">
                View cloud roadmap
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="db-community">
        <div className="shell db-community-inner">
          <div>
            <p className="db-kicker">Open source</p>
            <h2>Build with us.</h2>
            <p>
              Inspect the implementation, propose new connectors and help shape
              the DataBridge engine. Open source under Apache-2.0.
            </p>
          </div>
          <div className="db-community-actions">
            <a className="btn secondary" href={repo}>
              <Github size={19} /> View on GitHub
            </a>
            <Link className="btn secondary" href="/community">
              Contribute
            </Link>
            {info && (
              <div className="db-community-stats">
                <span>
                  <Star size={16} /> {info.stargazers_count} stars
                </span>
                <span>
                  <GitFork size={16} /> {info.forks_count} forks
                </span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
