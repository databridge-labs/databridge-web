import Link from "next/link";
import { notFound } from "next/navigation";
import { DocNav } from "@/components/doc-nav";
import { CodePanel } from "@/components/code";
import { documents, anchor } from "@/lib/docs";
import { highlight } from "@/lib/highlight";
import GettingStarted from "@/content/docs/getting-started.mdx";
import Installation from "@/content/docs/installation.mdx";
import Configuration from "@/content/docs/configuration.mdx";
import Execution from "@/content/docs/execution.mdx";
const pages = {
  "getting-started": GettingStarted,
  installation: Installation,
  configuration: Configuration,
  execution: Execution,
};
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return documents.map((d) => ({ slug: d.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = documents.find((d) => d.slug === slug);
  return doc
    ? { title: doc.title, alternates: { canonical: "/docs/" + slug } }
    : {};
}
export default async function Doc({ params }: Props) {
  const { slug } = await params;
  const index = documents.findIndex((d) => d.slug === slug);
  if (index < 0) notFound();
  const doc = documents[index];
  const Content = pages[doc.slug];
  const examples = await Promise.all(
    doc.examples.map(async (e) => ({
      ...e,
      html: await highlight(e.code, e.lang),
    })),
  );
  return (
    <div className="shell doc-layout">
      <DocNav current={slug} />
      <article className="prose">
        <div className="breadcrumbs">
          <Link href="/docs">Docs</Link> / {doc.title}
        </div>
        <h1 className="doc-title">{doc.title}</h1>
        <p className="subtle">Development documentation · Python 3.12</p>
        <Content
          components={{
            h2: ({ children }) => (
              <h2 id={anchor(String(children))}>{children}</h2>
            ),
          }}
        />
        <h2 id="examples">Examples</h2>
        {examples.map((e) => (
          <div key={e.heading}>
            <h3>{e.heading}</h3>
            <CodePanel {...e} />
          </div>
        ))}
        <p>
          <a
            href={`https://github.com/databridge-labs/databridge-web/blob/main/src/content/docs/${slug}.mdx`}
          >
            Edit this page on GitHub
          </a>
        </p>
        <div className="doc-prev">
          {index > 0 ? (
            <Link href={"/docs/" + documents[index - 1].slug}>
              Previous: {documents[index - 1].title}
            </Link>
          ) : (
            <span />
          )}
          {index < documents.length - 1 && (
            <Link href={"/docs/" + documents[index + 1].slug}>
              Next: {documents[index + 1].title}
            </Link>
          )}
        </div>
      </article>
      <aside className="toc">
        <h2>On this page</h2>
        {doc.headings.map((h) => (
          <a key={h} href={"#" + anchor(h)}>
            {h}
          </a>
        ))}
        <a href="#examples">Examples</a>
      </aside>
    </div>
  );
}
