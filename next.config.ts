import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: isGitHubPages ? "/chalkmap" : "",
  assetPrefix: isGitHubPages ? "/chalkmap/" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
