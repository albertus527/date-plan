import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site — export to `out/` for Cloudflare Pages (static assets,
  // no Worker runtime). Every route is prerendered.
  output: "export",
  pageExtensions: ["ts", "tsx"],
  images: { unoptimized: true },
};

export default nextConfig;
