import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    loader: 'custom',
    imageSizes: [400, 800],
    deviceSizes: [1200, 1920, 2560],
  },
};

export default nextConfig;
