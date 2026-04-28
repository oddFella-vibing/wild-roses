import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SWRConfig } from "swr";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "wild-roses",
  description: "Gallery for amazing paintings from AIC api",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <SWRConfig
        value={{
          shouldRetryOnError: false, // Stop spamming the API when it fails
          revalidateOnFocus: false, // Don't re-fetch every time you switch tabs
        }}
      >
        <body className=" flex flex-col">{children}</body>
      </SWRConfig>
    </html>
  );
}
