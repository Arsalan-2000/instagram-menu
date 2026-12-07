/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produce a self-contained server (`.next/standalone`) so we can deploy
  // without shipping the full node_modules.
  output: "standalone",
};

module.exports = nextConfig;
