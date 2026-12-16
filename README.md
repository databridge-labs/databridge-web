# DataBridge Web

Public product and documentation website for DataBridge Labs. The separate Cloud application is not part of this repository.

- Production domain: https://databridge.xanmoy.com
- Engine: https://github.com/databridge-labs/databridge
- Stack: Next.js App Router in `src/`, TypeScript, Tailwind CSS, MDX, Shiki, Geist, pnpm.

## Development

Use Node.js 24 and the pnpm version pinned in package.json.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Checks

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The integration registry and examples are in `src/lib/product.ts`. Content reflects the main branch of the engine; check the implementation and tests before changing feature availability. The logomark is sourced from the DataBridge Labs organization avatar used in the engine README.

## Deployment

Import this repository in Vercel as a Next.js project. Use Node.js 24, the root directory, and the default Next.js build settings. Set an optional read-only GITHUB_TOKEN server-side for public repository metadata. The website gracefully omits unavailable API values.

Add databridge.xanmoy.com to the Vercel project and follow its provided DNS record instructions. Do not modify the parent domain's existing DNS records. Configure main as the production branch and enable preview deployments. The Cloud subdomain belongs to a future separate application.

No authentication, database, tracking or paid product is included.

Technology marks are from [Simple Icons](https://github.com/simple-icons/simple-icons), used for identification only.

## Website previews

- [Desktop homepage](docs/screenshots/home-desktop.webp)
- [Mobile homepage](docs/screenshots/home-mobile.webp)
