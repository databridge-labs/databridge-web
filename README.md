<div align="center">
  <img src="public/brand/logo.png" width="96" alt="DataBridge logo" />
  <h1>DataBridge Web</h1>
  <p>Official product website and documentation for DataBridge Labs.</p>
  <p>
    <a href="https://databridge.xanmoy.com">Website</a> ·
    <a href="https://github.com/databridge-labs/databridge">DataBridge Engine</a> ·
    <a href="https://github.com/databridge-labs/docs">Engine Documentation</a>
  </p>
  <a href="https://github.com/databridge-labs/databridge-web/actions/workflows/ci.yml"><img src="https://github.com/databridge-labs/databridge-web/actions/workflows/ci.yml/badge.svg" alt="Website CI" /></a>
</div>

## Overview

DataBridge Web is the public-facing website for the DataBridge open-source data integration engine. Data pipelines. Built as code. It includes product information, architecture, an integration catalog, the official documentation, a roadmap and development updates. SQLite-to-CSV is available, ClickHouse is experimental and additional connectors are planned. For the verified engine demo, see the [engine quickstart](https://github.com/databridge-labs/databridge#quickstart-python-312-git-and-uv).

This repository contains the website only, not the Python execution engine or the future managed Bridgehouse application.

![DataBridge website preview](docs/screenshots/home-desktop.webp)

[Mobile preview](docs/screenshots/home-mobile.webp)

## Technology stack

- Next.js App Router, React and strict TypeScript
- Tailwind CSS, Geist fonts and Lucide icons
- Official documentation proxy and Shiki syntax highlighting
- pnpm with a committed lockfile
- Vitest, Playwright and GitHub Actions
- Docker and Docker Compose for self-hosted deployments

## Quick start with Docker

### Prerequisites

- Git
- Docker Engine or Docker Desktop with Docker Compose v2

No local Node.js or pnpm installation is required to run the container.

```bash
git clone https://github.com/databridge-labs/databridge-web.git
cd databridge-web
docker compose up --build -d
```

Open [http://localhost:3000](http://localhost:3000).

```bash
docker compose ps
docker compose logs -f web
```

Check application health:

```bash
curl http://localhost:3000/api/health
# {"status":"ok"}
```

The endpoint checks website liveness, independently of GitHub API availability.

Stop the service:

```bash
docker compose down
```

After updating the source, rebuild and recreate the container:

```bash
git pull --ff-only
docker compose up --build -d
```

### Run with Docker directly

Docker Compose is optional. Build and run the same production image with Docker CLI commands:

```bash
docker build -t databridge-web:local .
docker run -d --name databridge-web --init --restart unless-stopped -p 127.0.0.1:3000:3000 databridge-web:local
```

```bash
docker logs -f databridge-web
docker stop databridge-web
docker rm databridge-web
```

The multi-stage Dockerfile uses Node.js 24 with a Debian slim base, installs locked dependencies, builds Next.js standalone output, and copies only the production server, traced dependencies and public/static assets into the runtime image. The runtime process uses the non-root `node` user and has a built-in health check. The image is built from source; no prepublished container registry image is required.

## Local development

### Prerequisites

- Node.js 24
- pnpm 11.25.0 (pinned in `package.json`)

```bash
git clone https://github.com/databridge-labs/databridge-web.git
cd databridge-web
npm install -g pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The development server reloads when source files change.

For a local production build without Docker:

```bash
pnpm build
pnpm start
```

## Configuration

Copy `.env.example` to `.env` if you need custom Docker Compose settings or optional GitHub credentials.

```bash
cp .env.example .env
```

| Variable           | Default     | Purpose                                                                           |
| ------------------ | ----------- | --------------------------------------------------------------------------------- |
| `GITHUB_TOKEN`     | Unset       | Optional server-side, read-only token for public engine metadata and rate limits. |
| `WEB_BIND_ADDRESS` | `127.0.0.1` | Docker Compose host address.                                                      |
| `WEB_PORT`         | `3000`      | Docker Compose host port.                                                         |

The container always listens on port 3000. For example, set `WEB_PORT=8080` in `.env` and recreate the service to use `http://localhost:8080`.

For non-Docker development, Next.js also supports a local `.env.local` file. For a direct Docker run, pass a token with `--env GITHUB_TOKEN` after exporting it in the host shell.

Never commit environment files, add tokens to the Docker build context, expose them in client-side variables or pass them as build arguments. Public GitHub metadata is optional, and the website remains usable when the API is unavailable. Its server-side fetches use hourly revalidation, so metadata rendered during an unauthenticated build can refresh after the cache interval.

## Project structure

```text
databridge-web/
├── .github/workflows/    # CI and container smoke tests
├── docs/screenshots/    # Desktop and mobile previews
├── public/              # Brand and integration assets
├── src/
│   ├── app/             # App Router, pages, docs proxy and health endpoint
│   ├── components/      # Reusable website components
│   └── lib/             # Content, integrations and GitHub API
├── tests/               # Unit and Playwright browser tests
├── Dockerfile
├── compose.yaml
├── .dockerignore
├── .env.example
├── next.config.ts
├── package.json
└── pnpm-lock.yaml
```

The integration registry and examples live in `src/lib/product.ts`. Content follows the DataBridge engine's main branch; verify the engine implementation before updating capability claims.

## Documentation

The official documentation is maintained in [databridge-labs/docs](https://github.com/databridge-labs/docs). The website serves the existing GitHub Pages site under [databridge.xanmoy.com/docs/](https://databridge.xanmoy.com/docs/), including nested pages, search and static assets. No duplicate Markdown or MDX documentation is maintained here. Changes published by the documentation repository are picked up automatically, subject to the upstream and proxy cache lifetimes.

The proxy requires outbound HTTPS access to `databridge-labs.github.io`. If the upstream is unavailable, the website returns a 503 with a link to the original documentation.

## Quality checks

| Command             | Purpose                       |
| ------------------- | ----------------------------- |
| `pnpm lint`         | ESLint                        |
| `pnpm typecheck`    | Strict TypeScript checking    |
| `pnpm format:check` | Check formatting              |
| `pnpm format`       | Apply formatting              |
| `pnpm test`         | Run Vitest unit tests         |
| `pnpm build`        | Build the Next.js application |
| `pnpm test:e2e`     | Run Playwright browser tests  |

Before running browser tests, install Chromium and build the application:

```bash
pnpm exec playwright install chromium
pnpm build
pnpm test:e2e
```

Website CI runs quality checks and browser tests. A separate container job builds the production image and checks health, routes, static assets and the non-root runtime user.

## Deployment

### Self-hosted Docker

Deploy with Docker Compose on a Linux host. The default port is bound to localhost for use behind a reverse proxy such as Nginx or Caddy. Configure the proxy to forward HTTPS requests for `databridge.xanmoy.com` to `http://127.0.0.1:3000`.

For direct access on a trusted network, explicitly set `WEB_BIND_ADDRESS=0.0.0.0` and configure the host firewall. Use HTTPS and appropriate firewall rules for a public deployment.

### Vercel

Vercel remains an independent deployment option; a container is not required.

1. Import this repository as a Next.js project.
2. Select Node.js 24 and keep the repository root as the project directory.
3. Use the default installation and build settings.
4. Set the optional server-side `GITHUB_TOKEN` environment variable.
5. Add `databridge.xanmoy.com` and follow Vercel's provided DNS instructions.

The website uses regular Next.js output outside the Docker build. The Bridgehouse subdomain, `cloud.databridge.xanmoy.com`, is reserved for a separate future application.

## Contributing

Report website defects or propose improvements through this repository's issue tracker. Keep changes focused, preserve the established branding and verify technical claims against the engine repository. Run the quality checks before submitting a pull request.

## Brand and licensing

DataBridge is maintained by [DataBridge Labs](https://github.com/databridge-labs). The engine is licensed under Apache-2.0; this website is maintained separately. The logomark is the official organization mark. Technology marks are from [Simple Icons](https://github.com/simple-icons/simple-icons), used for identification only.
