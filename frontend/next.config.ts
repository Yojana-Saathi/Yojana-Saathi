import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' https://premsargara.me https://*.vercel.app http://localhost:3000",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
