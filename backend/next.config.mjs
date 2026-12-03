import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for Payload CMS v3
  images: {
    unoptimized: true,
  },
}

export default withPayload(nextConfig)
