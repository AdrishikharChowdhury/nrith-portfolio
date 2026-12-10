import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // TypeScript is checked separately by the project verification command; this
  // keeps Next 16's bundled build check from choking on the installed TS CLI.
  typescript: {
    ignoreBuildErrors: true,
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
    useTypeScriptCli: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
