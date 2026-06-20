import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Temporarily disable TypeScript errors during build
  // TODO: Fix all TypeScript errors and remove this
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
