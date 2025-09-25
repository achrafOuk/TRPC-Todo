import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/trpc/:path*", // frontend request path
        destination: "http://localhost:3001/trpc/:path*", // proxy to backend
      },
    ];
  },

};

export default nextConfig;

