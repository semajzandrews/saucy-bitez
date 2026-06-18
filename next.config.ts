import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Single Lenis instance in dev must match prod (DESIGN_LESSONS 06-03)
  reactStrictMode: false,
};

export default nextConfig;
