import type { NextConfig } from "next";

// cacheComponents stays off: the site is fully static and that flag forbids dynamicParams,
// which is what makes an unknown /d/<slug> return a real 404 instead of a blank page.
const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
