import { afterEach, describe, expect, it, vi } from "vitest";
import { serveDocs } from "../src/lib/docs-proxy";

const local = (path: string) =>
  new Request("https://databridge.xanmoy.com" + path);

afterEach(() => vi.unstubAllGlobals());

describe("official docs proxy", () => {
  it("normalizes directory paths and legacy pages", async () => {
    expect((await serveDocs(local("/docs"))).headers.get("location")).toBe(
      "/docs/",
    );
    expect(
      (await serveDocs(local("/docs/configuration?ref=old"))).headers.get(
        "location",
      ),
    ).toBe("/docs/architecture/configuration-and-execution/?ref=old");
  });
  it("preserves assets and rewrites canonical HTML", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          '<link rel="canonical" href="https://databridge-labs.github.io/docs/">',
          { headers: { "content-type": "text/html" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response("{}", { headers: { "content-type": "application/json" } }),
      );
    vi.stubGlobal("fetch", fetcher);
    const html = await serveDocs(local("/docs/"));
    expect(await html.text()).toContain("https://databridge.xanmoy.com/docs/");
    expect(fetcher.mock.calls[0][0]).toBe(
      "https://databridge-labs.github.io/docs/",
    );
    const asset = await serveDocs(local("/docs/search/search_index.json"));
    expect(await asset.text()).toBe("{}");
    expect(asset.headers.get("content-type")).toBe("application/json");
  });
  it("keeps upstream redirects same-origin and blocks redirects outside the docs", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(
          new Response(null, {
            status: 301,
            headers: {
              location:
                "https://databridge-labs.github.io/docs/project/overview/",
            },
          }),
        )
        .mockResolvedValueOnce(
          new Response(null, {
            status: 301,
            headers: { location: "https://example.org/" },
          }),
        ),
    );
    expect((await serveDocs(local("/docs/old/"))).headers.get("location")).toBe(
      "/docs/project/overview/",
    );
    expect((await serveDocs(local("/docs/old/"))).status).toBe(503);
  });
  it("preserves not found responses and handles upstream failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(new Response("Missing", { status: 404 }))
        .mockRejectedValueOnce(new Error("offline")),
    );
    expect((await serveDocs(local("/docs/missing/"))).status).toBe(404);
    expect((await serveDocs(local("/docs/"))).status).toBe(503);
  });
});
