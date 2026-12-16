import { describe, expect, it, vi, afterEach } from "vitest";
import { filterIntegrations } from "../src/lib/product";
import { github } from "../src/lib/github";
describe("integration catalog", () => {
  it("filters independently and together", () => {
    expect(
      filterIntegrations("click", "Databases", "Source", "Experimental").map(
        (i) => i.slug,
      ),
    ).toEqual(["clickhouse"]);
    expect(
      filterIntegrations("", "All", "Destination", "Available").map(
        (i) => i.slug,
      ),
    ).toEqual(["csv"]);
    expect(filterIntegrations("mysql", "All", "All", "All")).toEqual([]);
  });
});
describe("GitHub API", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("gracefully handles failures and rate limits", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 429 }),
    );
    expect(await github()).toBeNull();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));
    expect(await github()).toBeNull();
  });
  it("returns metadata from a successful response", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue({
          ok: true,
          json: async () => ({ stargazers_count: 3 }),
        }),
    );
    expect(await github()).toEqual({ stargazers_count: 3 });
  });
});
