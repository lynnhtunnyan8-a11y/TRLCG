import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: { ignoreBuildErrors: true },
  reactStrictMode: false,
  allowedDevOrigins: ["*.space-z.ai", "*.lovable.app", "127.0.0.1"],
  experimental: { serverActions: { bodySizeLimit: "30mb" } },
  async headers() {
    return [
      { source: "/((?!_next/static|_next/image|favicon.ico|icon-|manifest.json|sw.js).*)", headers: [
        { key: "Access-Control-Allow-Origin", value: "*" },
        { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
        { key: "Access-Control-Allow-Headers", value: "Content-Type, Authorization" },
        { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, max-age=0" } ] },
      { source: "/_next/static/(.*)", headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" } ] },
    ];
  },
};
export default nextConfig;
