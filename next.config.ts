import type { NextConfig } from "next";
import { redirects } from "./lib/redirects";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    qualities: [75, 85],
    localPatterns: [{ pathname: "/**", search: "" }],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  skipTrailingSlashRedirect: true,
  async redirects() {
    return redirects;
  },
};

export default nextConfig;
