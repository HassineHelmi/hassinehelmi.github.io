/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    // Pre-resized WebP files in public/img (see src/lib/image-loader.ts).
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
    deviceSizes: [640, 1080, 1280, 1920],
    imageSizes: [],
  },
  trailingSlash: true,
};

module.exports = nextConfig;
