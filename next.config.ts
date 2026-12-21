import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Run loaders (Tailwind/PostCSS) in worker threads: Hostinger's build sandbox
    // blocks the loopback TCP connection the default child-process pool needs.
    // Falls back to child processes on Node 24.13.1+, so build with Node 22.x.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    // Hero slideshow photos (swap for your own files in /public when ready)
    // (search omitted so Unsplash sizing params like ?w=2400 are allowed)
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
  async rewrites() {
    // Markdown copy of every page at its URL + ".md": /en.md, /pt/services.md, … (app/api/markdown)
    return [
      { source: "/:lang(pt|en).md", destination: "/api/markdown/:lang" },
      { source: "/:lang(pt|en)/:page(services|contact).md", destination: "/api/markdown/:lang/:page" },
    ];
  },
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
