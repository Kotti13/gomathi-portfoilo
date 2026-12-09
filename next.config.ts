import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    localPatterns: [
      { pathname: '/images/**' },
    ],
    remotePatterns: [
      // Cloudinary — profile photos, lesson plan images, media uploads
      {
        protocol: 'https' as const,
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  serverExternalPackages: ['sharp', 'cloudinary'],
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
