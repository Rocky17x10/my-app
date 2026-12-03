
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow LAN devices to access Next.js development resources and HMR.
  allowedDevOrigins: ["192.168.1.12"],

  experimental: {
    agentFeedback: true,
    // Signed-in pages render only after the browser has loaded the user (cookie session), so
    // they cannot be validated as instant on the server. Validate only segments that opt in
    // with `export const instant = true`.
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
