import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Salah & Sunnah | Your daily Islamic companion", description: "Prayer guides, authentic duas, hadith references, prayer times and the Hijri calendar." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
