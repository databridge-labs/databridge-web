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
  path: input/example.db
  query: SELECT id, name FROM customers
destination:
  type: csv
  path: output/customers.csv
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
uv sync --locked
uv run databridge --help`;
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
    code: `uv run databridge validate pipeline.yaml
# Configuration valid.
uv run databridge run pipeline.yaml
# Reports rows loaded and duration on success`,
    note: "Validate configuration without a database connection. Run requires the source database and tables.",
  },
  {
    label: "Python SDK",
    filename: "pipeline.py",
    lang: "python",
    code: `from databridge import Pipeline

pipeline = Pipeline.from_yaml("pipeline.yaml")
result = pipeline.run()
print(result.rows_loaded)
print(result.duration_seconds)`,
    note: "The public Pipeline interface loads a reusable configuration and returns publication metrics.",
  },
] as const;
