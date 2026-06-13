import HeroCarousel from "@/components/home/HeroCarousel";
import CategoryGrid from "@/components/home/CategoryGrid";
import DealsSection from "@/components/home/DealsSection";
import SecondLifeShelf from "@/components/home/SecondLifeShelf";
import ProductGridSection from "@/components/home/ProductGridSection";
import { products } from "@/data/products";

export default function Home() {
  return (
    <div className="pb-8" id="homepage">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Category Cards - overlapping the carousel */}
      <CategoryGrid />

      {/* Today's Deals */}
      <DealsSection />

      {/* Second Life Shelf - Project Insight differentiator */}
      <SecondLifeShelf />

      {/* Best Sellers */}
      <ProductGridSection
        title="Best Sellers in Electronics"
        products={[products[0], products[4], products[0], products[4], products[0]]}
      />

      {/* Trending */}
      <ProductGridSection
        title="Trending in Fashion"
        products={[products[1], products[3], products[1], products[3], products[1]]}
      />

      {/* Home & Living */}
      <ProductGridSection
        title="Home & Living"
        products={[products[2], products[0], products[4], products[2], products[3]]}
      />
    </div>
  );
}
