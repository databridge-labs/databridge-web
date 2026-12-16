"use client";
import { useState } from "react";
import Link from "next/link";
import { documents, anchor } from "@/lib/docs";
export function DocNav({ current }: { current?: string }) {
  const [query, setQuery] = useState("");
  const results = documents.filter((d) =>
    [d.title, ...d.headings]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <aside className="doc-nav">
      <h2>Documentation</h2>
      <input
        className="doc-search"
        aria-label="Search documentation"
        placeholder="Search docs"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <nav aria-label="Documentation">
        {results.map((d) => (
          <div key={d.slug}>
            <Link
              aria-current={current === d.slug ? "page" : undefined}
              href={"/docs/" + d.slug}
            >
              {d.title}
            </Link>
            {query &&
              d.headings
                .filter((h) => h.toLowerCase().includes(query.toLowerCase()))
                .map((h) => (
                  <Link
                    className="doc-search-result"
                    key={h}
                    href={`/docs/${d.slug}#${anchor(h)}`}
                  >
                    {h}
                  </Link>
                ))}
          </div>
        ))}
        {!results.length && <p>No matches</p>}
        <Link href="/architecture">Architecture</Link>
        <Link href="/integrations">Connectors</Link>
      </nav>
    </aside>
  );
}
