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
      description="Published release information from the DataBridge engine repository."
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
        <a className="text-link" href={repo + "/commits/main"}>
          View development history
        </a>
      </div>
    </Page>
  );
}
