import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PaperBoat Academy - Where your child starts a beautiful future",
  description: "By mastering Mathematics with vivid video lessons",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth"
    >
      <body className={`min-h-full flex flex-col ${inter.className} pt-20`}>{children}</body>
    </html>
  );
}
