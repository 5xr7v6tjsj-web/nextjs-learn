// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./**/*.{html,js,ts,jsx,tsx}"],
  // 临时 safelist，确保这些类被包含（用于调试）
  // safelist: ["font-bold", "mr-4", "text-blue-500"],
  theme: { extend: {} },
};

export default config;
