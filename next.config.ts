import type { NextConfig } from "next";

// Pages on the 2025 site that moved, so old links and search results still work.
const movedPages = {
  "/resume/epicGames": "/work/epic-games",
  "/resume/meta": "/work/meta",
  "/resume/apple": "/work/apple",
  "/resume/reputation": "/work/reputation",
  "/resume/dolbyIO": "/work/dolby-io",
  "/resume/STRATIM_OPENLANE": "/work/stratim",
  "/resume/gliffy": "/work/gliffy",
  "/projects/personalWebsite": "/projects/personal-site-2025",
  "/projects/kinshipr": "/projects/kndro",
  "/projects/5oclock": "/projects/5-oclock-somewhere",
};

const nextConfig: NextConfig = {
  redirects: () => [
    ...Object.entries(movedPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    })),
    // Temporary, in case these get pages of their own later.
    { source: "/resume", destination: "/#work", permanent: false },
    { source: "/projects", destination: "/#projects", permanent: false },
  ],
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
