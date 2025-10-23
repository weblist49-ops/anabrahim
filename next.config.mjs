// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // ✅ هذا هو اللي كيبدل "next export"
  output: 'export',

  // ✅ ضروري إلى كنت كستعمل <Image />
  images: { unoptimized: true },

  // ✅ باش ما تكونش مشاكل فـ hosting static
  trailingSlash: true,
};

export default nextConfig;
