import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: process.env.VERCEL_GIT_COMMIT_REF === "ch6"
    ? { NEXT_PUBLIC_HTTP_SERVER: "https://webdev-server-ch6-classroom.onrender.com" }
    : {},
};

export default nextConfig;
