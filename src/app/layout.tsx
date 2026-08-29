import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ICT & New Media Learning Hub",
  description: "Learn ICT and New Media through interactive educational platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50">
        <Navigation />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          {children}
        </main>
        <footer className="bg-gray-800 text-white mt-16 py-8 w-full">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p>© 2024 ICT & New Media Learning Hub. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-2">An educational platform for learning ICT and New Media concepts</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
