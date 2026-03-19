import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/register",
        destination: "/pages/register",
      },
    ];
  },
};

export default nextConfig;
