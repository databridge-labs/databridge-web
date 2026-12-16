import { DocsLink } from "@/components/docs-link";
import Link from "next/link";
import Image from "next/image";
import {
  Github,
  ArrowUpRight,
  Terminal,
  Layers,
  ShieldCheck,
  Database,
  FileCode2,
  Cloud,
  Container,
  GitFork,
  Star,
  Workflow,
  CheckCircle2,
} from "lucide-react";
import { FlowDiagram, ArchitectureDiagram } from "@/components/diagrams";
import { DeveloperTabs } from "@/components/code";
import { IntegrationCard } from "@/components/integrations";
import { demo, integrations, repo, origin } from "@/lib/product";
import { github, type RepoMetadata, type Release } from "@/lib/github";
import { highlight } from "@/lib/highlight";
export const metadata = { alternates: { canonical: origin } };
const features = [
  {
    icon: Database,
    title: "Extract",
    copy: "Stream SQLite query results as Arrow record batches without loading the entire dataset into one table.",
  },
  {
    icon: Layers,
    title: "Transform",
    copy: "Select and rename columns with explicit, typed configuration.",
  },
  {
    icon: ShieldCheck,
    title: "Validate",
    copy: "Check schema consistency and enforce non-null required columns before publication.",
  },
  {
    icon: FileCode2,
    title: "Deliver",
    copy: "Stage CSV data and publish the output only after successful execution.",
  },
];
export default async function Home() {
  const [examples, info, release] = await Promise.all([
    Promise.all(
      demo.map(async (e) => ({ ...e, html: await highlight(e.code, e.lang) })),
    ),
    github<RepoMetadata>(),
    github<Release>("/releases/latest"),
  ]);
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="live-dot" /> OPEN-SOURCE DATA INFRASTRUCTURE
            </div>
            <h1>
              Your data.
              <br />
              Your pipelines.
              <br />
              <span>Your infrastructure.</span>
            </h1>
            <p>
              Build, transform and execute data pipelines with a lightweight,
              programmable data integration engine.
            </p>
            <div className="actions">
              <DocsLink href="/docs/" className="btn primary">
                Get started
              </DocsLink>
              <a href={repo} className="btn secondary">
                <Github size={19} /> View on GitHub
              </a>
            </div>
            <div className="hero-meta">
              <span>Apache-2.0</span>
              <span>Python 3.12</span>
              <span>Early development</span>
            </div>
          </div>
          <FlowDiagram />
        </div>
      </section>
      <section className="tech-strip">
        <div className="shell tech-inner">
          <p>Built for the modern data stack.</p>
          <div>
            <span>
              <Image
                className="tech-logo"
                src="/integrations/python.svg"
                width={22}
                height={22}
                alt=""
              />
              Python
            </span>
            <span>
              <Image
                className="tech-logo"
                src="/integrations/apachearrow.svg"
                width={22}
                height={22}
                alt=""
              />
              Apache Arrow
            </span>
            <span>
              <Image
                className="tech-logo"
                src="/integrations/sqlite.svg"
                width={22}
                height={22}
                alt=""
              />
              SQLite
            </span>
            <span>
              <Image
                className="tech-logo"
                src="/integrations/docker.svg"
                width={22}
                height={22}
                alt=""
              />
              Docker
            </span>
          </div>
        </div>
      </section>
      <section className="section shell" id="capabilities">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE ENGINE</div>
            <h2>
              One engine.
              <br />
              Multiple data workflows.
            </h2>
          </div>
          <p>
            Declarative configuration, predictable execution and explicit data
            quality, with the data layer under your control.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((f) => (
            <article key={f.title}>
              <f.icon size={24} />
              <h3>{f.title}</h3>
              <p>{f.copy}</p>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/product">
          Explore the engine <ArrowUpRight size={15} />
        </Link>
      </section>
      <section className="section dark-panel">
        <div className="shell developer-grid">
          <div>
            <div className="eyebrow">DEVELOPER EXPERIENCE</div>
            <h2>Built for engineers who work with data.</h2>
            <p>
              Describe your pipeline in YAML. Validate it from the terminal, or
              integrate execution into your Python code.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 /> Versioned YAML configurations
              </li>
              <li>
                <CheckCircle2 /> CLI validation and execution
              </li>
              <li>
                <CheckCircle2 /> Reusable Python Pipeline interface
              </li>
            </ul>
            <DocsLink className="text-link" href="/docs/">
              Read the documentation <ArrowUpRight size={15} />
            </DocsLink>
          </div>
          <DeveloperTabs examples={examples} />
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">ARCHITECTURE</div>
            <h2>
              Engineered from
              <br />
              the data layer up.
            </h2>
          </div>
          <p>
            Arrow record batches connect the pipeline stages. The runner keeps
            extraction, transformation, quality checks and delivery separate.
          </p>
        </div>
        <ArchitectureDiagram />
        <Link className="text-link" href="/architecture">
          Explore the architecture <ArrowUpRight size={15} />
        </Link>
      </section>
      <section className="section dark-panel">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow">CONNECTIVITY</div>
              <h2>
                Connect to the systems
                <br />
                you already use.
              </h2>
            </div>
            <Link className="btn secondary" href="/integrations">
              Browse integrations
            </Link>
          </div>
          <div className="integration-grid">
            {integrations.map((item) => (
              <IntegrationCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">DEPLOYMENT</div>
            <h2>Run DataBridge your way.</h2>
          </div>
          <p>
            Start with the open-source engine. Keep execution in your own
            environment.
          </p>
        </div>
        <div className="deployment-grid">
          <article>
            <Terminal size={26} />
            <span className="status available">Available</span>
            <h3>DataBridge OSS</h3>
            <p>
              Source-based installation for Python developers. Run local
              pipelines with no mandatory control plane.
            </p>
            <DocsLink className="text-link" href="/docs/">
              Get started <ArrowUpRight size={15} />
            </DocsLink>
          </article>
          <article>
            <Container size={26} />
            <span className="status available">Development</span>
            <h3>Self-hosted</h3>
            <p>
              Build and run the development environment using Docker Compose,
              with dependencies in an isolated container.
            </p>
            <DocsLink
              className="text-link"
              href="/docs/development/deployment/"
            >
              Installation <ArrowUpRight size={15} />
            </DocsLink>
          </article>
          <article>
            <Cloud size={26} />
            <span className="status">Planned</span>
            <h3>DataBridge Cloud</h3>
            <p>
              A future managed execution platform with scheduling, centralized
              monitoring and team workspaces.
            </p>
            <Link className="text-link" href="/cloud">
              Cloud roadmap <ArrowUpRight size={15} />
            </Link>
          </article>
        </div>
      </section>
      <section className="section community-section">
        <div className="shell community-grid">
          <div>
            <div className="eyebrow">OPEN SOURCE</div>
            <h2>
              Open infrastructure.
              <br />
              Built in the open.
            </h2>
            <p>
              Apache-2.0 licensed. Explore the implementation, report issues and
              help build a more composable data engine.
            </p>
            <div className="actions">
              <a className="btn secondary" href={repo}>
                <Github size={18} /> Star on GitHub
              </a>
              <Link className="text-link" href="/community">
                Contribute <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <div className="repo-panel">
            <div className="repo-title">
              <Github size={22} />
              <div>
                databridge-labs / <b>databridge</b>
                <small>Open-source data integration engine</small>
              </div>
            </div>
            {info && (
              <div className="repo-stats">
                <span>
                  <Star size={18} />
                  {info.stargazers_count} stars
                </span>
                <span>
                  <GitFork size={18} />
                  {info.forks_count} forks
                </span>
                <span>
                  <Workflow size={18} />
                  {info.open_issues_count} issues / PRs
                </span>
              </div>
            )}
            <div className="repo-bottom">
              <span>Apache-2.0</span>
              <span>{release ? release.tag_name : "Development on main"}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="shell final-cta">
        <div>
          <h2>Build your next data pipeline.</h2>
          <p>Explore the engine, read the docs, or contribute to DataBridge.</p>
        </div>
        <DocsLink href="/docs/" className="btn primary">
          Get started
        </DocsLink>
      </section>
    </>
  );
}
