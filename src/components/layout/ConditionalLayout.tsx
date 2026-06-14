"use client";

import { usePathname } from "next/navigation";
import TopBanner from "@/components/layout/TopBanner";
import SubNav from "@/components/layout/SubNav";
import Footer from "@/components/layout/Footer";

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isSellerDashboard = pathname.startsWith("/seller");

  if (isSellerDashboard) {
    // Seller Central has its own navigation — no consumer chrome
    return <>{children}</>;
  }

  return (
    <>
      <TopBanner />
      <SubNav />
      <main className="flex-1 bg-amz-bg">
        {children}
      </main>
      <Footer />
    </>
  );
}
