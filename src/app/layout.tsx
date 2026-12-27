

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alok Thakur | Full Stack Developer",
  description:
    "Portfolio of Alok Thakur, a Full Stack Developer building modern, scalable and user-focused web applications.",
  keywords: [
    "Alok Thakur",
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Web Development",
  ],
  openGraph: {
    title: "Alok Thakur | Full Stack Developer",
    description:
      "Building thoughtful digital experiences through clean code and modern technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
