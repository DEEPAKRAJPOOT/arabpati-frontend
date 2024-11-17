/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['fungamess.games'],
  },
  output: 'standalone',
  compress: true,
};

export default nextConfig;
