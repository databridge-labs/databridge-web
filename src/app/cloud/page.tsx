import { Page } from "@/components/page";
import Link from "next/link";
export const metadata = {
  title: "DataBridge Cloud",
  alternates: { canonical: "/cloud" },
};
export default function Cloud() {
  return (
    <Page
      title="DataBridge Cloud"
      description="A proposed managed platform built on the DataBridge execution engine."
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
          The Cloud application is planned for cloud.databridge.xanmoy.com. No
          hosted service, pricing or sign-up is available today.
        </p>
        <Link href="/roadmap">View the roadmap</Link>
      </div>
    </Page>
  );
}
