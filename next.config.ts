import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/Millennium" : "";

const nextConfig: NextConfig = {
  ...(isProd && {
    output: "export",
    basePath,
  }),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};
export default nextConfig;
const nextConfig = {
  output: 'export',
  basePath: '/repo-name',
  trailingSlash: true,
  images: { unoptimized: true },
}
module.exports = nextConfig