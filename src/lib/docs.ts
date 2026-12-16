import { setup, yaml, demo } from "./product";
export const documents = [
  {
    slug: "getting-started",
    title: "Getting started",
    headings: [
      "Prerequisites",
      "Install from source",
      "Prepare a source database",
      "Run the pipeline",
    ],
    examples: [
      {
        heading: "Install from source",
        filename: "Terminal",
        code: setup,
        lang: "bash",
      },
      {
        heading: "Prepare a source database",
        filename: "pipeline.yaml",
        code: yaml,
        lang: "yaml",
      },
      {
        heading: "Run the pipeline",
        filename: "Terminal",
        code: demo[1].code,
        lang: "bash",
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation",
    headings: ["Local Python", "Container development", "Distribution"],
    examples: [
      {
        heading: "Local Python",
        filename: "Terminal",
        code: setup,
        lang: "bash",
      },
      {
        heading: "Container development",
        filename: "Terminal",
        code: "git clone https://github.com/databridge-labs/databridge.git\ncd databridge\ndocker compose build\ndocker compose run --rm databridge\n# Inside the container\nuv sync --locked\nuv run databridge version",
        lang: "bash",
      },
    ],
  },
  {
    slug: "configuration",
    title: "Configuration",
    headings: [
      "Versioned YAML",
      "Sources and destinations",
      "Transformation and quality",
      "Environment references",
    ],
    examples: [
      {
        heading: "Versioned YAML",
        filename: "pipeline.yaml",
        code: yaml,
        lang: "yaml",
      },
    ],
  },
  {
    slug: "execution",
    title: "Execution",
    headings: ["Pipeline lifecycle", "Command line", "Python interface"],
    examples: [
      {
        heading: "Command line",
        filename: "Terminal",
        code: demo[1].code,
        lang: "bash",
      },
      {
        heading: "Python interface",
        filename: "pipeline.py",
        code: demo[2].code,
        lang: "python",
      },
    ],
  },
] as const;
export function anchor(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
