import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paylenz — Financial Intelligence",
  description: "AI-powered expense and financial intelligence",
};

/** RootLayout: Provides global styles, document metadata, and shared HTML structure. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
