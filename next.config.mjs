/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // swcMinify: false,
  images: {
    domains: ['fungamess.games', 'sweepmobi.s3.us-east-1.amazonaws.com', 'github.com'],
  },
  output: 'standalone',
  compress: true,
};

export default nextConfig;
