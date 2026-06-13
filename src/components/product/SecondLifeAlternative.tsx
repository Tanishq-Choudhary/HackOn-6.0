"use client";

import Link from "next/link";
import { secondLifeProducts } from "@/data/products";

export default function SecondLifeAlternative({ productId }: { productId: string }) {
  const alternative = secondLifeProducts.find(p => p.id === productId);

  if (!alternative) return null;

  return (
    <div className="mt-3 border border-[#DDD] rounded-lg p-3 bg-[#FAFAFA]" id="second-life-alternative">
      <h3 className="text-sm-amz font-bold text-amz-dark mb-1">
        Save with Used - {alternative.conditionGrade || "Like New"}
      </h3>
      <div className="flex items-baseline gap-1">
        <span className="text-xxs text-[#565959]">₹</span>
        <span className="text-xl-amz font-medium text-[#B12704]">
          {alternative.price.toLocaleString()}
        </span>
      </div>
      <p className="text-xs-amz text-[#565959] mt-1 mb-2 leading-snug">
        Free delivery. Certified by Amazon Renewed. Less waste.
      </p>
      <Link
        href={`/product/${alternative.id}`}
        className="btn-amz-yellow w-full py-1.5 rounded-full text-xs-amz text-center block"
      >
        See Option
      </Link>
    </div>
  );
}
