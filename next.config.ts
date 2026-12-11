import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // hoster.by runs a plain Node.js app: `node server.js` from the deploy folder.
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.h2oclean.by" }],
        destination: "https://h2oclean.by/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
