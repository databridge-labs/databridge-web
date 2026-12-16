import { Page } from "@/components/page";
export const metadata = { title: "About", alternates: { canonical: "/about" } };
export default function About() {
  return (
    <Page
      title="DataBridge Labs"
      description="Building open-source data integration infrastructure."
    >
      <div className="prose">
        <p>
          DataBridge Labs maintains DataBridge, a Python-first data integration
          engine developed in the open. The project prioritizes composable
          pipeline contracts, explicit validation and reliable delivery.
        </p>
        <p>
          <a href="https://github.com/databridge-labs">
            Explore DataBridge Labs on GitHub.
          </a>
        </p>
      </div>
    </Page>
  );
}
