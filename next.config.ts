import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["@ai-sdk/mcp"],
  },
};
export default nextConfig;
