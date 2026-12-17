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
      description="SQLite source and CSV destination are available. ClickHouse source is experimental; other connectors are planned."
    >
      <Catalog />
    </Page>
  );
}
