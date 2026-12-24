import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SkillForge — Discover. Connect. Create.", description: "A verified, multi-college student talent ecosystem." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
