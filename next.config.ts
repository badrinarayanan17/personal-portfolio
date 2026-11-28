import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build → plain static site in /out (GitHub Pages, previews).
// On Vercel, leave it unset and everything works out of the box.
const isExport = process.env.STATIC_EXPORT === "1";
// Set when the site lives in a sub-folder, e.g. "/personal-portfolio" on GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  basePath,
  // Partial prerendering features aren't available in static export mode.
  cacheComponents: !isExport,
  partialPrefetching: !isExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isExport && { output: "export", images: { unoptimized: true } }),
};

export default nextConfig;
