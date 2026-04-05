/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict mode for best practices
  reactStrictMode: true,

  // Image optimization domains
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "apod.nasa.gov",
        pathname: "/apod/**",
      },
    ],
  },

  // Security headers for SEO & performance
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",    value: "nosniff" },
          { key: "X-Frame-Options",           value: "DENY" },
          { key: "X-XSS-Protection",          value: "1; mode=block" },
          { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Cache static assets aggressively
      {
        source: "/(.*)\\.(ico|png|jpg|jpeg|svg|woff|woff2)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },

  // Redirect www to non-www (SEO canonical)
  async redirects() {
    return [
      {
        source:      "/(.*)",
        has:         [{ type: "host", value: "www.fahryaditya.dev" }],
        destination: "https://fahryaditya.dev/:path*",
        permanent:   true,
      },
    ];
  },
};

export default nextConfig;
