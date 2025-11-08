import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 🔧 BARU: Optimize for Vercel deployment
  output: 'standalone',
  
  // 🔧 BARU: Image optimization
  images: {
    domains: [
      'z-cdn-media.chatglm.cn',
      'localhost',
      'vercel.app',
      'your-domain.com'
    ],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },
  
  // 🔧 BARU: Experimental features
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', '@wagmi/core', '@wagmi/connectors'],
  },
  
  // 🔧 BARU: Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
    ]
  },
  
  // 🔧 BARU: Redirects
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
    ]
  },
  
  // 🔧 BARU: Compression
  compress: true,
  
  // 🔧 BARU: Remove powered by header
  poweredByHeader: false,
  
  // 🔧 BARU: Webpack configuration
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true,
          },
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: -10,
            chunks: 'all',
          },
          react: {
            test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
            name: 'react',
            chunks: 'all',
            priority: 20,
          },
          web3: {
            test: /[\\/]node_modules[\\/](@wagmi|viem|ethers)[\\/]/,
            name: 'web3',
            chunks: 'all',
            priority: 15,
          },
        },
      }
    }
    
    return config
  },
  
  // Development settings (existing)
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;