declare module "next-pwa" {
  import { NextConfig } from "next";
  type PWAConfig = {
    dest?: string;
    disable?: boolean;
    register?: boolean;
    skipWaiting?: boolean;
  };
  function withPWA(nextConfig: NextConfig): NextConfig;
  export default function withPWA(
    config: PWAConfig
  ): (nextConfig: NextConfig) => NextConfig;
}
