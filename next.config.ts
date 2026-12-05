import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/projects/tubesavely-server",
        destination: "/projects/tubesavely-backend",
        permanent: true
      },
      {
        source: "/zh/projects/tubesavely-server",
        destination: "/zh/projects/tubesavely-backend",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
