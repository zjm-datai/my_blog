// next.config.js（或 next.config.ts，如果后缀是 .ts）
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 其他已有的配置项（如 reactStrictMode、images 等）*/
  reactStrictMode: true, // 示例：Next.js 推荐开启的严格模式
  
  // 在这里添加环境变量兜底配置，和 CommonJS 写法的逻辑完全一致
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api",
  },
};

export default nextConfig;