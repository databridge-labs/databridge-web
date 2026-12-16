import { Page } from "@/components/page";
import { Catalog } from "@/components/integrations";
export const metadata = {
  title: "Integrations",
  alternates: { canonical: "/integrations" },
};
export default function Integrations() {
  return (
    <Page
      title="Integrations"
      description="Explore the source and destination adapters implemented in the DataBridge engine. Experimental adapters are labeled separately."
    >
      <Catalog />
    </Page>
  );
}
