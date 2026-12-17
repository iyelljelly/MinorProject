import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Product art and seeded uploads are local SVGs; serve them as-is instead of
  // routing them through the image optimizer.
  images: { unoptimized: true },
};

export default nextConfig;
