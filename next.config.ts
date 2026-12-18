import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Episode covers and article images come straight from Substack.
    remotePatterns: [
      new URL("https://substackcdn.com/**"),
      new URL("https://substack-post-media.s3.amazonaws.com/public/images/**"),
    ],
  },
};

export default nextConfig;
