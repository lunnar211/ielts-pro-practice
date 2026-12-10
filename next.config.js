/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Basic security headers (the live site previously sent none of these;
  // HSTS comes from Vercel). SAMEORIGIN framing is safe: the app loads
  // the site top-level and the speaking rooms embed an external call
  // service, never this site itself.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
