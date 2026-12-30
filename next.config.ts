import type { NextConfig } from "next";
const config: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: { unoptimized: true },
  devIndicators: false,
  async rewrites() {
    // Everything under /api goes to Express except the two Next.js routes
    return [
      {
        source: "/api/:path((?!auth/|avatar$).*)",
        destination:
          (process.env.API_URL || "http://localhost:4000") + "/api/:path",
      },
    ];
  },
};
export default config;
