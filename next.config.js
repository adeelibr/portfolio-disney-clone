/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Display-only site: serve TMDB/public images as-is so Vercel bills no
    // Image Optimization transformations. TMDB already serves sized files.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
      },
    ],
  },
};

module.exports = nextConfig;
