/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react", "fuse.js"],
  },
  turbopack: {
    // Force Turbopack to treat THIS folder as the workspace root
    root: ".",
  },
};

export default nextConfig;
