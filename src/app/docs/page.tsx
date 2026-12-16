import Link from "next/link";
import { DocNav } from "@/components/doc-nav";
import { documents } from "@/lib/docs";
export const metadata = {
  title: "Documentation",
  alternates: { canonical: "/docs" },
};
export default function Docs() {
  return (
    <div className="shell doc-layout">
      <DocNav />
      <article className="prose">
        <h1 className="doc-title">Documentation</h1>
        <p>
          Learn to configure, validate and run DataBridge pipelines.
          Documentation reflects development on the main branch.
        </p>
        <div className="list-panel">
          {documents.map((d) => (
            <article key={d.slug}>
              <h3>
                <Link href={"/docs/" + d.slug}>{d.title}</Link>
              </h3>
              <p>{d.headings.join(" · ")}</p>
            </article>
          ))}
        </div>
      </article>
    </div>
  );
}
