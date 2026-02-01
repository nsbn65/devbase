import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.microcms-assets.io' }],
  },
}

module.exports = nextConfig