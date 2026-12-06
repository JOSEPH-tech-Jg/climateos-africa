/** @type {import('next').NextConfig} */
const apiTarget =
  process.env.NEXT_PUBLIC_API_PROXY_TARGET ||
  process.env.API_PROXY_TARGET ||
  "http://localhost:4000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@climateos/ui", "@climateos/charts", "@climateos/utilities"],
  async rewrites() {
    return [{ source: "/api/:path*", destination: apiTarget + "/api/:path*" }];
  },
};

module.exports = nextConfig;
