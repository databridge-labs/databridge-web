export const repo = "https://github.com/databridge-labs/databridge";
export const docsRepo = "https://github.com/databridge-labs/docs";
export const origin = "https://databridge.xanmoy.com";
export const integrations = [
  {
    slug: "sqlite",
    name: "SQLite",
    category: "Databases",
    direction: "Source",
    status: "Available",
    description:
      "Extract data with parameterized SQL queries and stream typed Arrow record batches.",
    source: "src/databridge/connectors/databases/sqlite.py",
  },
  {
    slug: "clickhouse",
    name: "ClickHouse",
    category: "Databases",
    direction: "Source",
    status: "Experimental",
    description:
      "HTTP Arrow streaming using the optional clickhouse-connect driver. Adapter tests use a mocked driver; live server verification is not established.",
    source: "src/databridge/connectors/databases/clickhouse.py",
  },
  {
    slug: "csv",
    name: "CSV",
    category: "File formats",
    direction: "Destination",
    status: "Available",
    description:
      "Publish staged CSV output atomically after successful extraction, transformation and validation.",
    source: "src/databridge/destinations/csv.py",
  },
] as const;
export type Integration = (typeof integrations)[number];
export function filterIntegrations(
  query: string,
  category: string,
  direction: string,
  status: string,
) {
  return integrations.filter(
    (i) =>
      `${i.name} ${i.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (category === "All" || i.category === category) &&
      (direction === "All" || i.direction === direction) &&
      (status === "All" || i.status === status),
  );
}
export const yaml = `version: 1
pipeline:
  name: customers
source:
  type: sqlite
  path: quickstart-demo/customers.db
  query: SELECT id, name FROM customers ORDER BY id
destination:
  type: csv
  path: quickstart-demo/customers.csv
  mode: error
execution:
  batch_size: 50000
transformations:
  rename:
    id: customer_id
quality:
  required_columns: [customer_id, name]`;
export const setup = `git clone https://github.com/databridge-labs/databridge.git
cd databridge
uv sync --locked --no-dev`;
export const demo = [
  {
    label: "Pipeline YAML",
    filename: "pipeline.yaml",
    lang: "yaml",
    code: yaml,
    note: "A declarative pipeline with explicit source, destination and quality rules.",
  },
  {
    label: "CLI",
    filename: "Terminal",
    lang: "bash",
    code: `uv run --locked --no-dev python examples/quickstart.py
uv run --locked --no-dev databridge validate quickstart-demo/pipeline.yaml
# Configuration valid.
uv run --locked --no-dev databridge run quickstart-demo/pipeline.yaml
# Rows loaded: 2
# Duration: 0.010 seconds
cat quickstart-demo/customers.csv
# "customer_id","name"
# 1,"Alice"
# 2,"Bob"`,
    note: "Verified with synthetic data in a fresh Python 3.12 environment. Duration varies. Start with the quickstart installation instructions.",
  },
  {
    label: "Python SDK",
    filename: "pipeline.py",
    lang: "python",
    code: `from databridge import Pipeline

pipeline = Pipeline.from_yaml("quickstart-demo/pipeline.yaml")
result = pipeline.run()
print(result.rows_loaded)
print(result.duration_seconds)`,
    note: "Create the example with the quickstart script first. Run this in place of the CLI run, before the CSV exists.",
  },
] as const;
