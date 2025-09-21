import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,

  // setup for proxying your Fastify backend to make backend and frontend appears on same url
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
