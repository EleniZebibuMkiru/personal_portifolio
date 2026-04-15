import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
// Apply them to your <html> tag:
// <html lang="en" className={`${spaceGrotesk.variable} ${jetbrains.variable}`}>

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

//
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "eleni-portfoilio",
  description: "developed by eleni, a passionate web developer specializing in React and Next.js. This portfolio showcases my projects, skills, and certifications, demonstrating my commitment to creating innovative and user-friendly web applications. Explore my work and credentials to see how I can contribute to your next project.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

