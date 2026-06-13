"use client";

import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "@/components/product/ProductCard";
import { dealProducts, products } from "@/data/products";

export default function DealsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  // Show all products as deals for visual density
  const deals = [...dealProducts, ...products].slice(0, 5);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = dir === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white px-4 sm:px-5 py-5 max-w-amz mx-auto mt-4" id="deals-section">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-2xl-amz font-bold text-amz-dark">Today&apos;s Deals</h2>
        <a href="/" className="text-sm-amz text-amz-link hover:text-amz-link-hover hover:underline">
          See all deals
        </a>
      </div>

      <div className="relative">
        {/* Scroll arrows */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-20 bg-white shadow-md rounded-r flex items-center justify-center hover:bg-gray-50"
          aria-label="Scroll left"
        >
          <FiChevronLeft className="text-xl text-gray-600" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-20 bg-white shadow-md rounded-l flex items-center justify-center hover:bg-gray-50"
          aria-label="Scroll right"
        >
          <FiChevronRight className="text-xl text-gray-600" />
        </button>

        {/* Cards */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-2 py-2"
        >
          {deals.map((product, i) => (
            <div key={`${product.id}-deal-${i}`} className="min-w-[200px] w-[200px] sm:min-w-[220px] sm:w-[220px] flex-shrink-0 border border-[#EEE] rounded-sm">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
