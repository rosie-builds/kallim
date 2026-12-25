/** @type {import('next').NextConfig} */
// المسار بييجي من البيئة: فاضي على Vercel (kallim.vercel.app)، و"/kallim" على GitHub Pages
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: base,
  assetPrefix: base,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: base },
};
export default nextConfig;
