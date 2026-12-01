import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // PREVIEW=1 builds a relocatable copy (relative asset paths) for static previews
  ...(process.env.PREVIEW ? { assetPrefix: "." } : {}),
};

export default nextConfig;
