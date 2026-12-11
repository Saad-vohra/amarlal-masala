import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: root,
  devIndicators: false,
  // Lets phones on the same Wi-Fi load the dev site
  allowedDevOrigins: ["192.168.1.5", "*.local"],
  images: { formats: ["image/webp"] },
};
export default nextConfig;
