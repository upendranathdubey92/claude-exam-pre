import type { NextConfig } from "next";

// cacheComponents is off: the whole site is static content, and it forbids
// dynamicParams, which is what makes an unknown /domains/<slug> a real 404.
const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
