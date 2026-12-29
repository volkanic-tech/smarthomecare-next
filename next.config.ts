import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.smartcareservices.com.au",
          },
        ],
        destination: "https://smartcareservices.com.au/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
