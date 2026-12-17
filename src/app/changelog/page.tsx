import { Page } from "@/components/page";
import { github, type Release } from "@/lib/github";
import { repo } from "@/lib/product";
export const metadata = {
  title: "Changelog",
  alternates: { canonical: "/changelog" },
};
export default async function Changelog() {
  const releases = await github<Release[]>("/releases?per_page=10");
  return (
    <Page
      title="Changelog"
      description="Published releases and dated development milestones from the DataBridge engine repository."
    >
      <div className="list-panel">
        {releases?.map((r) => (
          <article key={r.tag_name}>
            <h3>
              <a href={r.html_url}>{r.name || r.tag_name}</a>
            </h3>
            <p>{r.published_at.slice(0, 10)}</p>
            <p>{r.body?.slice(0, 300)}</p>
          </article>
        ))}
        {!releases?.length && (
          <p>
            {releases
              ? "No published GitHub releases yet."
              : "Release information is temporarily unavailable."}
          </p>
        )}
        <article>
          <h3>16 December 2026 · Development milestones</h3>
          <ul>
            <li>
              <a
                href={repo + "/commit/5591521a62692ac47b2275f47b82e572606aa0d4"}
              >
                Complete SQLite-to-CSV pipeline execution
              </a>
            </li>
            <li>
              <a
                href={repo + "/commit/77e1f2160ec13d1bf9e94d58004b39896ad2be7f"}
              >
                Public Python Pipeline interface
              </a>{" "}
              and{" "}
              <a
                href={repo + "/commit/30ef14721a5bbbfa95d30b7959b8f0d1a04143d5"}
              >
                CLI run command
              </a>
            </li>
            <li>
              <a
                href={repo + "/commit/23109861280938547c61f38f493dfdd06ef8bb35"}
              >
                Experimental ClickHouse source adapter
              </a>
            </li>
          </ul>
        </article>
        <a className="text-link" href={repo + "/commits/main"}>
          View development history
        </a>
      </div>
    </Page>
  );
}
