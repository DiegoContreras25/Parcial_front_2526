/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.thecocktaildb.com" },
    ],
  },
};

module.exports = nextConfig;