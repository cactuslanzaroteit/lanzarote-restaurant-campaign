/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove 'standalone' output for next start compatibility
  // output: 'standalone', // Commented out for next start compatibility
  
  // Remove invalid turbo config
  // experimental: {
  //   turbo: {
  //     resolveAlias: {
  //       // Force Turbopack to find tailwindcss
  //       tailwindcss: require.resolve('tailwindcss'),
  //     },
  //   },
  // },
  
  // Remove console logs in production for cleaner output
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'maps.googleapis.com',
        pathname: '/**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  },
}

module.exports = nextConfig