import type { NextConfig } from "next";
const nextConfig: NextConfig = { poweredByHeader: false, images: { remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }, { protocol: "https", hostname: "api2.sololearn.com" }] } };
export default nextConfig;
