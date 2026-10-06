import type { NextConfig } from "next";

type RemotePattern = {
  protocol: "http" | "https";
  hostname: string;
  port?: string;
  pathname?: string;
};

/**
 * Image sources allowed by the next/image optimizer.
 *
 * R2_PUBLIC_BASE_URL is the public bucket domain (a custom domain, or the
 * `pub-<account>.r2.dev` development URL). The trailing wildcard keeps
 * pre-existing Cloudinary URLs and Unsplash working while those records are
 * gradually replaced.
 */
function getImageRemotePatterns(): RemotePattern[] {
  const patterns: RemotePattern[] = [
    {
      protocol: "https",
      hostname: "images.unsplash.com",
    },
  ];

  const r2BaseUrl = process.env.R2_PUBLIC_BASE_URL?.trim();

  if (r2BaseUrl) {
    try {
      const { hostname, port, protocol } = new URL(
        r2BaseUrl.includes("://") ? r2BaseUrl : `https://${r2BaseUrl}`
      );

      patterns.unshift({
        protocol: protocol === "http:" ? "http" : "https",
        hostname,
        ...(port ? { port } : {}),
      });
    } catch {
      console.warn(
        "[next.config] R2_PUBLIC_BASE_URL is not a valid URL; R2 images will not be optimized."
      );
    }
  }

  patterns.push({
    protocol: "https",
    hostname: "**",
  });

  return patterns;
}

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
    remotePatterns: getImageRemotePatterns(),
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/admin",
        destination: "/dashboard",
        permanent: false,
      },
      {
        source: "/admin/:path*",
        destination: "/dashboard/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
