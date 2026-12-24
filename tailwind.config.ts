import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { forge: { bg: "#101310", panel: "#1A201B", lime: "#C5F36A", text: "#E9EDE4", muted: "#8C968B", line: "#303A31" } }, fontFamily: { sans: ["Arial", "sans-serif"] } } }, plugins: [] };
export default config;
