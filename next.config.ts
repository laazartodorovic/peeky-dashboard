import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // The profile sits in the bottom left corner, so the dev badge moves to the other side.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
