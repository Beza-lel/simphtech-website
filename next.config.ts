import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    turbopackRustReactCompiler: true,
    useOffline: true,
  },
  images: {
    // next/image re-encodes every source at quality 75 by default, which was
    // visibly softening the case-study artwork on top of its own compression.
    // Next 16 requires each quality a component asks for to be declared here.
    qualities: [75, 90],
    remotePatterns: [
      {
        hostname: "flagcdn.com",
        pathname: "/**",
        protocol: "https",
      },
    ],
  },
  partialPrefetching: true,
  reactCompiler: true,
  // The portfolio moved from /projects to /work in the redesign.
  redirects() {
    return Promise.resolve([
      { destination: "/work", permanent: true, source: "/projects" },
    ]);
  },
};

export default nextConfig;
