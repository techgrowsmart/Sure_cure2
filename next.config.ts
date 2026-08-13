import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  output: "standalone",
  deploymentId: process.env.APP_VERSION || process.env.GIT_SHA || undefined,
};

export default nextConfig;
