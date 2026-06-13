"use client";

import Image from "next/image";
import Link from "next/link";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi";
import { Product } from "@/data/products";

function StarRating({ rating, count }: { rating: number; count: number }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-amz-star text-sm" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-amz-star text-sm" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-amz-star text-sm" />);
    }
  }
  return (
    <div className="flex items-center gap-1">
      <div className="flex">{stars}</div>
      <span className="text-amz-link text-xs-amz">{count.toLocaleString()}</span>
    </div>
  );
}

function ConfidenceBadge({ score }: { score: number }) {
  let badgeClass = "confidence-badge";
  if (score < 70) badgeClass += " low";
  else if (score < 85) badgeClass += " medium";

  return (
    <span className={badgeClass}>
      <HiShieldCheck className="text-sm" />
      {score}% Purchase Confidence
    </span>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="block bg-white group relative"
      id={`product-card-${product.id}`}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-amz-dark text-white text-xxs px-2 py-0.5 rounded-sm font-medium">
            {product.badge}
          </span>
        </div>
      )}

      {/* Deal badge */}
      {product.deal && product.dealPercent && (
        <div className="absolute top-2 right-2 z-10">
          <span className="deal-badge">-{product.dealPercent}%</span>
        </div>
      )}

      {/* Image */}
      <div className="relative w-full aspect-square bg-white p-4 flex items-center justify-center overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={300}
          height={300}
          className="object-contain max-h-full w-auto group-hover:scale-105 transition-transform duration-200"
        />
      </div>

      {/* Info */}
      <div className="p-3">
        {/* Title */}
        <h3 className="text-sm-amz text-amz-dark leading-tight line-clamp-2 group-hover:text-amz-link-hover transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mt-1">
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>

        {/* Price */}
        <div className="mt-1.5">
          <div className="flex items-baseline gap-1">
            <span className="text-xxs">₹</span>
            <span className="text-xl-amz font-medium text-amz-dark">{product.price.toLocaleString()}</span>
          </div>
          {product.originalPrice && (
            <div className="flex items-center gap-1.5 text-xs-amz text-[#565959]">
              <span>M.R.P.: <span className="line-through">₹{product.originalPrice.toLocaleString()}</span></span>
              {product.dealPercent && (
                <span className="text-amz-red font-medium">({product.dealPercent}% off)</span>
              )}
            </div>
          )}
        </div>

        {/* Prime */}
        {product.prime && (
          <div className="mt-1 flex items-center gap-1">
            <span className="text-amz-link font-bold text-xxs tracking-wider">prime</span>
            <span className="text-xxs text-[#565959]">FREE delivery <strong>{product.deliveryDate}</strong></span>
          </div>
        )}

        {/* Purchase Confidence - the key differentiator */}
        <div className="mt-2">
          <ConfidenceBadge score={product.confidenceScore} />
        </div>
      </div>
    </Link>
  );
}

export { StarRating, ConfidenceBadge };
