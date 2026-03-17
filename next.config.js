/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config');
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
    localeDetection: false, // true/false hona chahiye
  },
  images: {
    domains: ['upload.wikimedia.org', 'res.cloudinary.com', 't.scdn.co', 'charts-images.scdn.co'],
  },
};

module.exports = nextConfig;
