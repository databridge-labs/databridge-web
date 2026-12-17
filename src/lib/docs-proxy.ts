const upstream = "https://databridge-labs.github.io";
const publishedRoot = "https://databridge.xanmoy.com/docs/";
const legacy: Record<string, string> = {
  "/docs/getting-started": "/docs/",
  "/docs/installation": "/docs/development/deployment/",
  "/docs/configuration": "/docs/architecture/configuration-and-execution/",
  "/docs/execution": "/docs/architecture/configuration-and-execution/",
};

function unavailable() {
  return new Response(
    'Documentation is temporarily unavailable. <a href="https://databridge-labs.github.io/docs/">Open the original documentation.</a>',
    {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );
}

export async function serveDocs(request: Request): Promise<Response> {
  const { pathname, search } = new URL(request.url);
  const head = request.method === "HEAD";
  // Keep the Docusaurus directory URLs slash-terminated so all relative links,
  // search workers, CSS, images and scripts resolve under /docs/.
  const normalized = pathname.replace(/\/$/, "");
  const alias = legacy[normalized];
  const target =
    alias ??
    (!pathname.endsWith("/") && !pathname.split("/").at(-1)?.includes(".")
      ? pathname + "/"
      : null);
  if (target) {
    return new Response(null, {
      status: 308,
      headers: { Location: target + search },
    });
  }
  if (!pathname.startsWith("/docs/"))
    return new Response("Not found", { status: 404 });

  try {
    // Do not forward cookies, authorization headers or user-provided hosts.
    const response = await fetch(upstream + pathname, {
      method: head ? "HEAD" : "GET",
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) return unavailable();
      const redirect = new URL(location, upstream + pathname);
      if (
        redirect.origin !== upstream ||
        !redirect.pathname.startsWith("/docs/")
      )
        return unavailable();
      return new Response(null, {
        status: response.status,
        headers: {
          Location: redirect.pathname + redirect.search + redirect.hash,
        },
      });
    }
    if (response.status >= 500) return unavailable();
    const contentType =
      response.headers.get("content-type") ?? "application/octet-stream";
    const headers = new Headers({
      "Content-Type": contentType,
      "Cache-Control": response.ok
        ? "public, max-age=300, s-maxage=300"
        : "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    if (head) return new Response(null, { status: response.status, headers });
    // Docusaurus emits canonical URLs and sitemap URLs using site_url. Keep them
    // on the public website, while leaving the original site and repo intact.
    if (contentType.includes("text/html") || contentType.includes("xml")) {
      const content = (await response.text()).replaceAll(
        upstream + "/docs/",
        publishedRoot,
      );
      return new Response(content, { status: response.status, headers });
    }
    return new Response(response.body, { status: response.status, headers });
  } catch {
    return unavailable();
  }
}
