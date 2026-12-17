import { Page } from "@/components/page";
export const metadata = {
  title: "Privacy",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <Page
      title="Privacy"
      description="Privacy information for the public DataBridge website."
    >
      <div className="prose">
        <p>
          This website does not implement user accounts, analytics tracking or
          data collection forms. Hosting infrastructure may process standard
          request logs. Public repository metadata is retrieved server-side from
          GitHub.
        </p>
        <p>
          External links are subject to the destination provider’s privacy
          terms. The planned Bridgehouse application is not part of this
          website.
        </p>
      </div>
    </Page>
  );
}
