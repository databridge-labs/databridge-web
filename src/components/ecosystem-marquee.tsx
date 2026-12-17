"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

const logos = [
  ["aws", "AWS", "Amazon Web Services (AWS)"],
  ["azure", "Azure", "Microsoft Azure"],
  ["google-cloud", "Google Cloud", "Google Cloud (GCP)"],
  ["databricks", "Databricks", "Databricks"],
  ["snowflake", "Snowflake", "Snowflake"],
  ["clickhouse", "ClickHouse", "ClickHouse"],
  ["fabric", "Fabric", "Microsoft Fabric"],
  ["bigquery", "BigQuery", "Google BigQuery"],
  ["redshift", "Redshift", "Amazon Redshift"],
  ["postgresql", "PostgreSQL", "PostgreSQL"],
  ["mysql", "MySQL", "MySQL"],
  ["sql-server", "SQL Server", "Microsoft SQL Server"],
  ["oracle", "Oracle", "Oracle Database"],
  ["mongodb", "MongoDB", "MongoDB"],
  ["sqlite", "SQLite", "SQLite"],
  ["duckdb", "DuckDB", "DuckDB"],
  ["s3", "Amazon S3", "Amazon S3"],
  ["azure-blob", "Azure Blob", "Azure Blob Storage"],
  ["google-cloud-storage", "Cloud Storage", "Google Cloud Storage"],
  ["parquet", "Parquet", "Apache Parquet"],
  ["csv", "CSV", "CSV"],
  ["json", "JSON", "JSON"],
  ["excel", "Excel", "Microsoft Excel"],
] as const;

const rows = [logos.slice(0, 12), logos.slice(12)];

export function EcosystemMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="shell db-stack" aria-labelledby="ecosystem-heading">
      <h2 id="ecosystem-heading">Building for the modern data ecosystem</h2>
      <p className="db-stack-summary">
        SQLite and CSV are available; ClickHouse is experimental. All other
        logos represent the planned ecosystem, not available integrations.
      </p>
      <div className="db-stack-marquee" data-paused={paused}>
        {rows.map((row, index) => (
          <div
            className="db-stack-row"
            key={index}
            tabIndex={0}
            aria-label={`Ecosystem logos, row ${index + 1}`}
            role="group"
          >
            <div className="db-stack-track">
              {[false, true].map((duplicate) => (
                <ul
                  className="db-stack-logos"
                  key={String(duplicate)}
                  aria-hidden={duplicate || undefined}
                >
                  {row.map(([slug, label, name]) => (
                    <li key={slug} title={name}>
                      <Image
                        src={`/ecosystem/${slug}.svg`}
                        width={28}
                        height={28}
                        alt={name}
                        loading="eager"
                      />
                      <span aria-hidden="true">{label}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="db-stack-toggle"
        aria-label={paused ? "Resume logo animation" : "Pause logo animation"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={13} /> : <Pause size={13} />}
      </button>
    </section>
  );
}
