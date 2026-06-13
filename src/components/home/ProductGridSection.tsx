"use client";

import ProductCard from "@/components/product/ProductCard";
import { Product } from "@/data/products";

interface ProductGridSectionProps {
  title: string;
  products: Product[];
  seeMoreLink?: string;
}

export default function ProductGridSection({ title, products, seeMoreLink = "/" }: ProductGridSectionProps) {
  return (
    <div className="bg-white px-4 sm:px-5 py-5 max-w-amz mx-auto mt-4" id={`grid-${title.replace(/\s+/g, "-").toLowerCase()}`}>
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-2xl-amz font-bold text-amz-dark">{title}</h2>
        <a href={seeMoreLink} className="text-sm-amz text-amz-link hover:text-amz-link-hover hover:underline">
          See more
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {products.map((product, i) => (
          <div key={`${product.id}-grid-${i}`} className="border border-[#EEE] rounded-sm">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
