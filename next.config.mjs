/** @type {import('next').NextConfig} */
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '/kallim';
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: base,
  assetPrefix: base,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: base },
};
export default nextConfig;
