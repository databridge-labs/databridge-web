"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FileText, Search } from "lucide-react";
import {
  filterIntegrations,
  integrations,
  type Integration,
} from "@/lib/product";
export function IntegrationCard({ item }: { item: Integration }) {
  return (
    <Link className="integration-card" href={`/integrations/${item.slug}`}>
      <div className="integration-top">
        <span className="integration-icon">
          {item.slug === "csv" ? (
            <FileText size={23} />
          ) : (
            <Image
              className="tech-logo"
              src={`/integrations/${item.slug}.svg`}
              alt=""
              width={24}
              height={24}
            />
          )}
        </span>
        <span
          className={`status ${item.status === "Available" ? "available" : ""}`}
        >
          {item.status}
        </span>
      </div>
      <h3>{item.name}</h3>
      <span className="subtle">
        {item.category} · {item.direction}
      </span>
      <p>{item.description}</p>
    </Link>
  );
}
export function Catalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [direction, setDirection] = useState("All");
  const [status, setStatus] = useState("All");
  const items = filterIntegrations(query, category, direction, status);
  return (
    <>
      <div className="filters">
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Search integrations"
            placeholder="Search integrations"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {[
          {
            label: "Category",
            value: category,
            set: setCategory,
            options: ["All", ...new Set(integrations.map((i) => i.category))],
          },
          {
            label: "Direction",
            value: direction,
            set: setDirection,
            options: ["All", "Source", "Destination"],
          },
          {
            label: "Status",
            value: status,
            set: setStatus,
            options: ["All", "Available", "Experimental"],
          },
        ].map((f) => (
          <label key={f.label}>
            {f.label}
            <select value={f.value} onChange={(e) => f.set(e.target.value)}>
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p className="subtle" aria-live="polite">
        {items.length} {items.length === 1 ? "integration" : "integrations"}
      </p>
      <div className="integration-grid">
        {items.map((item) => (
          <IntegrationCard key={item.slug} item={item} />
        ))}
      </div>
      {items.length === 0 && <p>No integrations match your filters.</p>}
    </>
  );
}
