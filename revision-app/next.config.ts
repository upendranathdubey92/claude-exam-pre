import type { NextConfig } from "next";

// cacheComponents stays off: the site is fully static and that flag forbids dynamicParams,
// which is what makes an unknown /d/<slug> return a real 404 instead of a blank page.
// PAGES_BASE_PATH is set only by the GitHub Pages workflow; local `next start` is unchanged.
const pagesBase = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  ...(pagesBase
    ? { output: "export", basePath: pagesBase, trailingSlash: true, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
