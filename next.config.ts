import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (generates the `out/` folder).
  output: "export",
  // Set by the Pages workflow (e.g. "/kelvin-to-rgb"); empty for local dev.
  basePath: process.env.PAGES_BASE_PATH || "",
  // Writes pt/index.html instead of pt.html, so /pt/ works on GitHub Pages.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
