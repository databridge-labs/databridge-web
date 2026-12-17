"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

const logos = [
  ["aws", "Amazon Web Services (AWS)"],
  ["azure", "Microsoft Azure"],
  ["google-cloud", "Google Cloud (GCP)"],
  ["databricks", "Databricks"],
  ["snowflake", "Snowflake"],
  ["clickhouse", "ClickHouse"],
  ["fabric", "Microsoft Fabric"],
  ["bigquery", "Google BigQuery"],
  ["redshift", "Amazon Redshift"],
  ["postgresql", "PostgreSQL"],
  ["mysql", "MySQL"],
  ["sql-server", "Microsoft SQL Server"],
  ["oracle", "Oracle Database"],
  ["mongodb", "MongoDB"],
  ["sqlite", "SQLite"],
  ["duckdb", "DuckDB"],
  ["s3", "Amazon S3"],
  ["azure-blob", "Azure Blob Storage"],
  ["google-cloud-storage", "Google Cloud Storage"],
  ["parquet", "Apache Parquet"],
  ["csv", "CSV"],
  ["json", "JSON"],
  ["excel", "Microsoft Excel"],
];

export function EcosystemMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="shell db-stack" aria-labelledby="ecosystem-heading">
      <div className="db-stack-heading">
        <h2 id="ecosystem-heading">Building for the modern data ecosystem</h2>
        <button
          type="button"
          className="db-stack-toggle"
          aria-label={paused ? "Resume logo animation" : "Pause logo animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
      <div
        className="db-stack-marquee"
        data-paused={paused}
        tabIndex={0}
        aria-label="Ecosystem logos"
        role="group"
      >
        <div className="db-stack-track">
          {[false, true].map((duplicate) => (
            <ul
              className="db-stack-logos"
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
            >
              {logos.map(([slug, name]) => (
                <li key={slug}>
                  <Image
                    src={`/ecosystem/${slug}.svg`}
                    width={32}
                    height={32}
                    alt=""
                    loading="eager"
                  />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
