/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // GSC P1 fixes - 301 permanent redirects for removed/renamed pages
      {
        source: '/philosophy',
        destination: '/getting-started',
        permanent: true,
      },
      {
        source: '/our-philosophy',
        destination: '/getting-started',
        permanent: true,
      },
      {
        source: '/book',
        destination: '/getting-started',
        permanent: true,
      },
      {
        source: '/how-it-works',
        destination: '/getting-started',
        permanent: true,
      },
      {
        source: '/free-guide',
        destination: '/audit',
        permanent: true,
      },
      {
        source: '/calculator',
        destination: '/audit',
        permanent: true,
      },
    ]
  },
};

module.exports = nextConfig;
