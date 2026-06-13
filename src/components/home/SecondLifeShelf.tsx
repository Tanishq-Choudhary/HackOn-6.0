"use client";

import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import SecondLifeCard from "@/components/product/SecondLifeCard";
import { secondLifeProducts } from "@/data/products";

export default function SecondLifeShelf() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = dir === "left" ? -280 : 280;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white px-4 sm:px-5 py-5 max-w-amz mx-auto mt-4 second-life-accent" id="second-life-shelf">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl-amz font-bold text-amz-dark">Second Life Picks</h2>
          <span className="inline-flex items-center gap-1 bg-green-50 text-amz-green text-xxs font-medium px-2 py-0.5 rounded-full border border-green-200">
            <FaLeaf className="text-[10px]" /> Sustainable
          </span>
        </div>
        <a href="/" className="text-sm-amz text-amz-link hover:text-amz-link-hover hover:underline">
          See all renewed
        </a>
      </div>
      <p className="text-xs-amz text-[#565959] mb-3">
        Certified refurbished products — tested, graded, and guaranteed. Save money, reduce waste.
      </p>

      <div className="relative">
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

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-2 py-2"
        >
          {secondLifeProducts.map((product, i) => (
            <SecondLifeCard key={`${product.id}-sl-${i}`} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
