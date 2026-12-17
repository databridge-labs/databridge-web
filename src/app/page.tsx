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
  ArrowRight,
  Database,
  Files,
  Plug,
  Warehouse,
} from "lucide-react";
import { DeveloperTabs } from "@/components/code";
import { EcosystemMarquee } from "@/components/ecosystem-marquee";
import { demo, integrations, repo, origin } from "@/lib/product";
import { github, type RepoMetadata } from "@/lib/github";
import { highlight } from "@/lib/highlight";
import "./home.css";

export const metadata = { alternates: { canonical: origin } };

function PipelineVisual() {
  const sources = [
    { label: "Databases", icon: Database },
    { label: "Files", icon: Files },
    { label: "APIs", icon: Plug },
  ];
  const destinations = [
    { label: "Databases", icon: Database },
    { label: "Warehouses", icon: Warehouse },
    { label: "Files", icon: Files },
  ];

  return (
    <figure
      className="db-network"
      aria-label="DataBridge connector vision: multiple source categories, one execution engine, and multiple destination categories."
    >
      <div className="db-network-labels">
        <span>Sources</span>
        <span>Execution engine</span>
        <span>Destinations</span>
      </div>
      <div className="db-network-flow">
        <div className="db-network-bank">
          {sources.map(({ label, icon: Icon }) => (
            <div className="db-network-node" key={label}>
              <Icon size={21} strokeWidth={1.6} />
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="db-network-rail" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="db-network-core">
          <div className="db-network-mark">
            <Image src="/brand/logo.png" alt="" width={70} height={70} />
            <strong>DataBridge</strong>
          </div>
        </div>
        <div className="db-network-rail db-network-rail-out" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="db-network-bank">
          {destinations.map(({ label, icon: Icon }) => (
            <div className="db-network-node" key={label}>
              <Icon size={21} strokeWidth={1.6} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="db-network-stages">
        <span>Extract</span>
        <span>Transform</span>
        <span>Validate</span>
        <span>Deliver</span>
      </div>
      <div className="db-network-format">Apache Arrow record batches</div>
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
        <EcosystemMarquee />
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

      <section className="db-deployment" aria-labelledby="deployment-heading">
        <div className="shell">
          <h2 id="deployment-heading">One engine. Two ways to run it.</h2>
          <div className="db-deploy-grid">
            <article className="db-oss" aria-labelledby="oss-heading">
              <div className="db-deploy-top">
                <span className="db-deploy-type">
                  <Terminal size={19} aria-hidden="true" /> Self-hosted
                </span>
                <span className="db-deploy-status">Available today</span>
              </div>
              <h3 id="oss-heading">DataBridge OSS</h3>
              <p>Build and run data pipelines on your own infrastructure.</p>
              <ul className="db-deploy-features">
                <li>
                  <Check size={17} aria-hidden="true" /> Versioned YAML and
                  Python SDK
                </li>
                <li>
                  <Check size={17} aria-hidden="true" /> Local pipeline
                  execution via CLI
                </li>
                <li>
                  <Check size={17} aria-hidden="true" /> Docker development
                  environment
                </li>
              </ul>
              <DocsLink className="btn primary" href="/docs/">
                Get started
              </DocsLink>
            </article>
            <article
              className="db-bridgehouse"
              aria-labelledby="bridgehouse-heading"
            >
              <div className="db-deploy-top">
                <span className="db-deploy-type">
                  <Cloud size={20} aria-hidden="true" /> Managed platform
                </span>
                <span className="db-deploy-status">Planned</span>
              </div>
              <h3 id="bridgehouse-heading">
                Bridgehouse<span aria-hidden="true">.</span>
              </h3>
              <p>
                The hosted DataBridge experience, designed to manage pipelines
                from one place.
              </p>
              <ul className="db-deploy-features">
                <li>Managed execution and scheduling</li>
                <li>Centralized pipeline monitoring</li>
                <li>Team workspaces and connections</li>
              </ul>
              <Link className="btn secondary" href="/cloud">
                Explore Bridgehouse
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
