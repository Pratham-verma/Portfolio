/** @type {import('next').NextConfig} */

// GitHub Pages serves this repo at /<repo-name>. The deploy workflow passes
// the right base path in PAGES_BASE_PATH (empty for a custom domain).
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
