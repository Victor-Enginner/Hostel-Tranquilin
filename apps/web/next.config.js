/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@tranquilin/ui", "@tranquilin/shared"],
  images: {
    domains: ["images.unsplash.com"],
  },
}

module.exports = nextConfig
