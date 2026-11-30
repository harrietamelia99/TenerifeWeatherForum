/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Disable incremental compilation cache to ensure clean builds on Vercel
  async redirects() {
    return [
      { source: '/where-to-stay', destination: '/plan-your-trip', permanent: true },
    ];
  },
  experimental: {
    turbotrace: undefined,
  },
};

export default nextConfig;
