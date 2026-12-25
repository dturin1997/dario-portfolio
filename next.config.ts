import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: "/Dario-Turin-Resume.pdf",
      has: [{ type: "query", key: "download", value: "1" }],
      headers: [{
        key: "Content-Disposition",
        value: 'attachment; filename="Dario-Turin-Resume.pdf"',
      }],
    }];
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
