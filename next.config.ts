import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // <-- Añade esta línea
  images: {
    unoptimized: true
  }
};

export default nextConfig;
