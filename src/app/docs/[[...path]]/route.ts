import { serveDocs } from "@/lib/docs-proxy";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const GET = serveDocs;
export const HEAD = serveDocs;
