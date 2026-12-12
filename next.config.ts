import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Archival media will be served from external object storage / CDN.
    remotePatterns: [],
  },
};

export default nextConfig;
