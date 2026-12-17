import { Page } from "@/components/page";
import { repo } from "@/lib/product";
import { github, type Contributor } from "@/lib/github";
export const metadata = {
  title: "Community",
  alternates: { canonical: "/community" },
};
export default async function Community() {
  const contributors = await github<Contributor[]>("/contributors?per_page=12");
  return (
    <Page
      title="Build DataBridge with us"
      description="Get involved in the open-source project."
    >
      <div className="prose">
        <h2>Contributing</h2>
        <p>
          Read the contribution guidelines, inspect the architecture and open a
          focused issue or pull request. Include reproducible examples without
          private datasets or credentials.
        </p>
        <ul>
          <li>
            <a href={repo + "/blob/main/CONTRIBUTING.md"}>
              Contribution guidelines
            </a>
          </li>
          <li>
            <a href={repo + "/issues"}>Issues and feature requests</a>
          </li>
          <li>
            <a href={repo}>Source repository</a>
          </li>
        </ul>
        {contributors?.length ? (
          <>
            <h2>Contributors</h2>
            <ul>
              {contributors.map((c) => (
                <li key={c.login}>
                  <a href={c.html_url}>{c.login}</a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </Page>
  );
}
