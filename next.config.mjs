/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.inanlarcity.com',
        pathname: '/assets/images/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
