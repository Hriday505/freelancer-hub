/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    allowedDevOrigins: ["http://192.168.0.109:3000"], // your device IP
  },
};

module.exports = nextConfig;
