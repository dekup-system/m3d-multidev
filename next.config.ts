import type { NextConfig } from "next";

/**
 * O blog do ecossistema vive em um app separado (apps/blog do repo M3dAgent) e e
 * servido neste dominio por rewrite. A URL final continua sendo
 * www.m3dmultidev.com.br/blog/... — o que preserva a autoridade do dominio.
 *
 * Configure BLOG_BASE_URL na Vercel quando o deploy do blog existir.
 */
const BLOG_BASE_URL = (process.env.BLOG_BASE_URL ?? "https://organic-blog-lovat.vercel.app").replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  poweredByHeader: false,
  async rewrites() {
    return [
      { source: "/blog", destination: `${BLOG_BASE_URL}/blog` },
      { source: "/blog/:path*", destination: `${BLOG_BASE_URL}/blog/:path*` },
    ];
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
  ],
};

export default nextConfig;

