import type { Metadata } from "next";
import "./globals.css";
import ConditionalLayout from "@/components/layout/ConditionalLayout";
import EvaluatorGuide from "@/components/tour/EvaluatorGuide";

export const metadata: Metadata = {
  title: "Online Shopping site in India: Shop online for Mobiles, Laptops, Home Appliances | Project Insight",
  description:
    "Free delivery on millions of items. Browse thousands of products from top brands at Amazon.in. Purchase with confidence — powered by Project Insight.",
  keywords: "Amazon, online shopping, India, electronics, fashion, home, second life, refurbished",
  icons: {
    icon: "/favicon.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-amazon antialiased min-h-screen flex flex-col">
        <ConditionalLayout>
          {children}
        </ConditionalLayout>
        <EvaluatorGuide />
      </body>
    </html>
  );
}
