/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@climateos/ui", "@climateos/maps", "@climateos/charts", "@climateos/components", "@climateos/utilities"],
}

module.exports = nextConfig
