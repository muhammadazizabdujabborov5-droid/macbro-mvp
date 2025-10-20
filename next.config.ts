import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // статический экспорт в папку /out
  images: {
    unoptimized: true, // чтобы next/image не требовал image-оптимизатор
  },
};

export default nextConfig;