import type { NextConfig } from "next";

const config: NextConfig = {
  // Keep standard Next.js output for Vercel and local production builds.
  output: process.env.DOCKER_BUILD === "1" ? "standalone" : undefined,
  // MkDocs uses directory URLs and relative asset paths beneath /docs/.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default config;
