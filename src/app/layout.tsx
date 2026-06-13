import type { Metadata } from "next";
import "./globals.css";
import TopBanner from "@/components/layout/TopBanner";
import SubNav from "@/components/layout/SubNav";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Amazon.in: Online Shopping India - Buy Mobiles, Laptops, Home Appliances | Project Insight",
  description:
    "Free delivery on millions of items. Browse thousands of products from top brands at Amazon.in. Purchase with confidence — powered by Project Insight.",
  keywords: "Amazon, online shopping, India, electronics, fashion, home, second life, refurbished",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-amazon antialiased min-h-screen flex flex-col">
        <TopBanner />
        <SubNav />
        <main className="flex-1 bg-amz-bg">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
