/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Serve pictures as they are. The image optimizer is not needed here and has had remote
  // code execution flaws.
  images: { unoptimized: true },
};

export default nextConfig;
