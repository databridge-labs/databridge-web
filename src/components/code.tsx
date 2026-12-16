"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
type Example = {
  label: string;
  filename: string;
  code: string;
  html: string;
  note: string;
};
export function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState("Copy");
  return (
    <button
      className="copy"
      aria-label={status === "Copied" ? "Copied" : "Copy code"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setStatus("Copied");
          setTimeout(() => setStatus("Copy"), 1800);
        } catch {
          setStatus("Copy unavailable");
        }
      }}
    >
      {status === "Copied" ? <Check size={14} /> : <Copy size={14} />} {status}
    </button>
  );
}
export function CodePanel({
  code,
  html,
  filename,
}: {
  code: string;
  html: string;
  filename: string;
}) {
  return (
    <div className="code-panel">
      <div className="code-head">
        <span>{filename}</span>
        <CopyButton value={code} />
      </div>
      <div className="code-body" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
export function DeveloperTabs({ examples }: { examples: Example[] }) {
  const [index, setIndex] = useState(0);
  const item = examples[index];
  return (
    <div className="demo">
      <div className="tabs" role="tablist" aria-label="Developer examples">
        {examples.map((e, i) => (
          <button
            id={`tab-${i}`}
            key={e.label}
            role="tab"
            tabIndex={i === index ? 0 : -1}
            aria-selected={i === index}
            aria-controls="example-panel"
            onKeyDown={(event) => {
              if (
                ["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)
              ) {
                event.preventDefault();
                const next =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? examples.length - 1
                      : (i +
                          (event.key === "ArrowRight" ? 1 : -1) +
                          examples.length) %
                        examples.length;
                setIndex(next);
                document.getElementById(`tab-${next}`)?.focus();
              }
            }}
            onClick={() => setIndex(i)}
          >
            {e.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="example-panel" aria-labelledby={`tab-${index}`}>
        <CodePanel {...item} />
        <p className="demo-note">{item.note}</p>
      </div>
    </div>
  );
}
