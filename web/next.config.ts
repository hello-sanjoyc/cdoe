import type { NextConfig } from "next";

const cmsUrl = new URL(process.env.NEXT_PUBLIC_CMS_URL ?? "http://localhost:1337");

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    cms: {
      stale: 60,
      revalidate: 60,
      expire: 3600,
    },
  },
  images: {
    // Strapi runs on localhost during development; the remote pattern still
    // restricts optimization to its upload directory.
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: cmsUrl.protocol.replace(":", "") as "http" | "https",
        hostname: cmsUrl.hostname,
        port: cmsUrl.port,
        pathname: "/uploads/**",
      },
    ],
  },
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
