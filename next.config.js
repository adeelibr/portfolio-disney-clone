/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "image.tmdb.org",
      },
    ],
  },
};

module.exports = nextConfig;
