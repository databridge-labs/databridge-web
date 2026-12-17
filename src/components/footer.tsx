import { DocsLink } from "@/components/docs-link";
import Link from "next/link";
import { Github } from "lucide-react";
import { Brand } from "./brand";
import { repo, docsRepo } from "@/lib/product";
const columns = [
  [
    "Product",
    ["Engine", "/product"],
    ["Integrations", "/integrations"],
    ["Architecture", "/architecture"],
    ["Bridgehouse", "/cloud"],
  ],
  [
    "Developers",
    ["Documentation", "/docs/"],
    ["Project overview", "/docs/project/overview/"],
    ["Source code", repo],
    ["Documentation source", docsRepo],
  ],
  [
    "Resources",
    ["Solutions", "/solutions"],
    ["Changelog", "/changelog"],
    ["Roadmap", "/roadmap"],
    ["Community", "/community"],
  ],
  [
    "Organization",
    ["About", "/about"],
    ["GitHub", "https://github.com/databridge-labs"],
    ["Privacy", "/privacy"],
  ],
];
export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              Open-source data integration infrastructure.
              <br />
              Built by DataBridge Labs.
            </p>
          </div>
          {columns.map(([title, ...links]) => (
            <div key={title as string}>
              <h3>{title}</h3>
              {links.map((l) => {
                const [label, href] = l as string[];
                return href.startsWith("/docs/") ? (
                  <DocsLink key={href} href={href}>
                    {label}
                  </DocsLink>
                ) : (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} DataBridge Labs</span>
          <a href={repo} aria-label="GitHub">
            <Github size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
}
