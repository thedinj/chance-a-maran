import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Set by scripts/update.sh, which builds beside the live .next and swaps it in when complete.
    distDir: process.env.NEXT_DIST_DIR || ".next",
    assetPrefix: process.env.NODE_ENV === "production" ? "/admin" : undefined,
    typescript: {
        // Type checking runs on dev machines and in CI — skip it on the Pi
        // where tsc OOMs under Next.js's build process.
        ignoreBuildErrors: true,
    },
};

export default nextConfig;
