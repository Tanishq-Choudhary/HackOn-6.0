// Seller Dashboard has its own navigation (Seller Central header).
// This layout strips the default Amazon consumer chrome (TopBanner, SubNav, Footer).
export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="seller-layout">
      {children}
    </div>
  );
}
