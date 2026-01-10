// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ============================================================================
  // PERFORMANCE & BUILD OPTIMIZATIONS
  // ============================================================================
  
  // Enable React 19 strict mode for better error detection
  reactStrictMode: true,
  
  // Enable gzip/brotli compression
  compress: true,
  
  // Remove X-Powered-By header for security
  poweredByHeader: false,
  
  // ============================================================================
  // TURBOPACK CONFIGURATION (Next.js 16 - Stable)
  // ============================================================================
  
  turbopack: {
    // Enable faster Fast Refresh (5-10x faster than Webpack)
  },
  
  // ============================================================================
  // EXPERIMENTAL FEATURES (Next.js 16 + React 19)
  // ============================================================================
  
  experimental: {
    // Optimize package imports for faster builds
    optimizePackageImports: [
      'lucide-react',
      '@radix-ui/react-icons',
      'date-fns',
    ],
    
    // Enable Server Actions for forms
    serverActions: {
      bodySizeLimit: '2mb',
      allowedOrigins: ['localhost:3000'],
    },
  },
  
  // ============================================================================
  // IMAGE OPTIMIZATION
  // ============================================================================
  
  images: {
    // Remote image sources
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.vecteezy.com',
      },
      {
        protocol: 'https',
        hostname: 'mintlify.s3-us-west-1.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'seeklogo.com',
      },
      {
        protocol: 'https',
        hostname: 'asset.brandfetch.io',
      },
      {
        protocol: 'https',
        hostname: 'github.githubassets.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
    
    // Modern image formats
    formats: ['image/avif', 'image/webp'],
    
    // Device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    
    // Image sizes for smaller thumbnails
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
    // Minimum cache time
    minimumCacheTTL: 3600,
    
    // SVG security
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  
  // ============================================================================
  // SECURITY HEADERS
  // ============================================================================
  
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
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
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
    ];
  },
  
  // ============================================================================
  // REDIRECTS
  // ============================================================================
  
  async redirects() {
    return [];
  },
  
  // ============================================================================
  // LOGGING
  // ============================================================================
  
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
