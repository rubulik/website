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
  title: {
    default: "Rubulik | Home",
    template: "Rubulik | %s",
  },
  description: "Konveksi dan pembuatan busana berkualitas sejak 2014.",
  icons: {
    icon: "/rubulik.ico",              // favicon utama
    shortcut: "/rubulik.ico",          // untuk browser lama
    apple: "/apple-touch-icon.png",    // opsional untuk iOS
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        {/* Tag tambahan untuk kompatibilitas */}
        <link rel="icon" href="/rubulik.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
