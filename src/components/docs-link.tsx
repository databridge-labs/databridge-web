import type { ComponentPropsWithoutRef } from "react";

// The docs path serves MkDocs HTML rather than a React Server Component.
// Force full-document navigation; Next.js Link would request an RSC payload.
export function DocsLink(props: ComponentPropsWithoutRef<"a">) {
  return <a {...props} />;
}
