import { Page } from "@/components/page";
import Link from "next/link";
export const metadata = {
  title: "Bridgehouse",
  alternates: { canonical: "/cloud" },
};
export default function Bridgehouse() {
  return (
    <Page
      title="Bridgehouse"
      description="The planned managed DataBridge platform for running, scheduling and monitoring pipelines."
    >
      <div className="prose">
        <span className="status">Planned</span>
        <h2>Future capabilities</h2>
        <ul>
          <li>Managed execution and scheduling</li>
          <li>Centralized monitoring</li>
          <li>Team workspaces and managed connections</li>
        </ul>
        <p>
          Bridgehouse is planned for cloud.databridge.xanmoy.com. No hosted
          service, pricing or sign-up is available today.
        </p>
        <Link href="/roadmap">View the roadmap</Link>
      </div>
    </Page>
  );
}
