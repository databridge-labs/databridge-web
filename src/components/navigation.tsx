"use client";
import { DocsLink } from "@/components/docs-link";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Github, Star } from "lucide-react";
import { Brand } from "./brand";
import { repo } from "@/lib/product";
const groups = [
  {
    label: "Product",
    links: [
      ["Engine", "/product"],
      ["Architecture", "/architecture"],
      ["Cloud roadmap", "/cloud"],
    ],
  },
  { label: "Integrations", href: "/integrations" },
  { label: "Solutions", href: "/solutions" },
  { label: "Documentation", href: "/docs/" },
  {
    label: "Resources",
    links: [
      ["Changelog", "/changelog"],
      ["Roadmap", "/roadmap"],
      ["Community", "/community"],
    ],
  },
];
export default function Navigation({ stars }: { stars?: number }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dismiss = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
        if (mobile) menu.current?.focus();
      }
    };
    const click = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", click);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", click);
    };
  }, [mobile]);
  const close = () => {
    setOpen(null);
    setMobile(false);
  };
  return (
    <header ref={root} className="header">
      <div className="shell nav">
        <Brand />
        <nav
          aria-label="Main navigation"
          className={`nav-links ${mobile ? "mobile-open" : ""}`}
        >
          {groups.map((g) =>
            g.href ? (
              g.href.startsWith("/docs/") ? (
                <DocsLink key={g.label} onClick={close} href={g.href}>
                  {g.label}
                </DocsLink>
              ) : (
                <Link key={g.label} onClick={close} href={g.href}>
                  {g.label}
                </Link>
              )
            ) : (
              <div key={g.label} className="nav-group">
                <button
                  type="button"
                  aria-expanded={open === g.label}
                  onClick={() => setOpen(open === g.label ? null : g.label)}
                >
                  {g.label}
                  <ChevronDown size={14} />
                </button>
                {open === g.label && (
                  <div className="dropdown">
                    {g.links?.map(([label, href]) => (
                      <Link key={href} onClick={close} href={href}>
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
          <DocsLink
            href="/docs/"
            onClick={close}
            className="btn primary mobile-cta"
          >
            Get started
          </DocsLink>
        </nav>
        <div className="nav-actions">
          <a
            href={repo}
            className="github-link"
            aria-label="DataBridge source on GitHub"
          >
            <Github size={19} />
            {stars !== undefined && (
              <span className="star-count">
                <Star size={13} />
                {stars}
              </span>
            )}
          </a>
          <DocsLink className="btn primary small" href="/docs/">
            Get started
          </DocsLink>
        </div>
        <button
          ref={menu}
          className="menu-toggle"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
