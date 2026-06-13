"use client";

import Image from "next/image";
import Link from "next/link";
import { FaLeaf, FaRecycle } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi";
import { Product } from "@/data/products";
import { StarRating } from "./ProductCard";

const gradeColors: Record<string, string> = {
  "Like New": "bg-green-100 text-green-800 border-green-300",
  "Very Good": "bg-emerald-50 text-emerald-700 border-emerald-300",
  "Good": "bg-yellow-50 text-yellow-700 border-yellow-300",
  "Acceptable": "bg-orange-50 text-orange-700 border-orange-300",
};

export default function SecondLifeCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="block bg-white group relative min-w-[220px] w-[220px] flex-shrink-0 border border-[#DDD] hover:shadow-md transition-shadow"
      id={`second-life-card-${product.id}`}
    >
      {/* Renewed badge */}
      <div className="absolute top-2 left-2 z-10">
        <span className="inline-flex items-center gap-1 bg-amz-green text-white text-xxs px-2 py-0.5 rounded-sm font-medium">
          <FaRecycle className="text-[10px]" /> Renewed
        </span>
      </div>

      {/* Image */}
      <div className="relative w-full aspect-square bg-white p-4 flex items-center justify-center overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          className="object-contain max-h-full w-auto group-hover:scale-105 transition-transform duration-200"
        />
      </div>

      {/* Info */}
      <div className="p-3 border-t border-[#EEE]">
        <h3 className="text-xs-amz text-amz-dark leading-tight line-clamp-2">
          {product.name}
        </h3>

        <div className="mt-1">
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>

        {/* Price */}
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-lg-amz font-medium text-amz-dark">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-xxs text-[#565959] line-through">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Savings & Sustainability */}
        {product.sustainabilitySavings && (
          <div className="mt-1.5 flex items-center gap-1 text-amz-green">
            <FaLeaf className="text-xs" />
            <span className="text-xxs font-medium">Save {product.sustainabilitySavings}% — Sustainable choice</span>
          </div>
        )}

        {/* Condition grade */}
        {product.conditionGrade && (
          <div className="mt-1.5">
            <span className={`inline-block text-xxs px-1.5 py-0.5 rounded border font-medium ${gradeColors[product.conditionGrade] || "bg-gray-100 text-gray-700 border-gray-300"}`}>
              {product.conditionGrade}
            </span>
          </div>
        )}

        {/* Confidence */}
        <div className="mt-1.5">
          <span className="confidence-badge text-[10px]">
            <HiShieldCheck className="text-xs" />
            {product.confidenceScore}%
          </span>
        </div>
      </div>
    </Link>
  );
}
