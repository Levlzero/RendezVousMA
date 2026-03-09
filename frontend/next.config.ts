import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mode standalone pour le Dockerfile de production
  output: "standalone",

  images: {
    remotePatterns: [
      // Backend local (dev)
      { protocol: "http",  hostname: "localhost", port: "3001" },
      // Backend production
      { protocol: "https", hostname: "api.rendezvous.ma" },
      // Cloudinary (v2 — anticipé pour migration facile)
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
