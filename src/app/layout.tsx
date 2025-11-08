import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "../styles/windows-98.css";
import { Toaster } from "@/components/ui/toaster";
import { Web3Provider } from "@/components/providers/web3-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "GCWAN Staking Arena - NFT Staking Game",
  description: "Stack your NFTs and earn GCWAN tokens in this anime-inspired Web3 staking game on Polygon Amoy testnet.",
  keywords: ["NFT", "Staking", "Web3", "Polygon", "GCWAN", "Game", "Anime", "DeFi"],
  authors: [{ name: "GCWAN Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "GCWAN Staking Arena",
    description: "Stack your NFTs and earn GCWAN tokens in this anime-inspired Web3 staking game",
    url: "https://chat.z.ai",
    siteName: "GCWAN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GCWAN Staking Arena",
    description: "Stack your NFTs and earn GCWAN tokens in this anime-inspired Web3 staking game",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-mono antialiased bg-gray-300 text-black`}
      >
        <Web3Provider>
          {children}
          <Toaster />
        </Web3Provider>
      </body>
    </html>
  );
}
