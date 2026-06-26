import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Allow images from any HTTPS source (for future avatar/tech icon features)
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  // Ensure env vars are accessible
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  // Allow local network access in development
  allowedDevOrigins: ['192.168.5.206'],
};

export default nextConfig;
