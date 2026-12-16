import { DocsLink } from "@/components/docs-link";
import { notFound } from "next/navigation";
import Link from "next/link";
import { integrations, repo } from "@/lib/product";
import { Page } from "@/components/page";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return integrations.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = integrations.find((i) => i.slug === slug);
  return item
    ? { title: item.name, alternates: { canonical: `/integrations/${slug}` } }
    : {};
}
export default async function Integration({ params }: Props) {
  const { slug } = await params;
  const item = integrations.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <Page title={item.name} description={item.description}>
      <div className="prose">
        <span className="status">
          {item.status} · {item.direction}
        </span>
        <h2>Configuration</h2>
        <p>
          {item.slug === "sqlite"
            ? "Configure the SQLite file path, SQL query and optional named parameters."
            : item.slug === "clickhouse"
              ? "Configure host, port, secure connection, database, username, password and query. The optional clickhouse-connect package must be installed separately."
              : "Configure a file path and publication mode: error (default) or overwrite."}
        </p>
        <p>
          <DocsLink href="/docs/architecture/configuration-and-execution/">
            Configuration reference
          </DocsLink>{" "}
          · <a href={`${repo}/blob/main/${item.source}`}>Implementation</a>
        </p>
        <Link href="/integrations">All integrations</Link>
      </div>
    </Page>
  );
}
