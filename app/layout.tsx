import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Favicon Generator", description: "Generate favicons from text or emoji" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="bg-gray-950 text-white min-h-screen">{children}</body></html>;
}
