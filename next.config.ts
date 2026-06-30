import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // R3F + Next.js: transpile three to resolve ESM/CJS add-on mismatches
  // (spec §3). drei/postprocessing add-ons import three submodules as ESM.
  transpilePackages: ["three"],
};

export default nextConfig;
