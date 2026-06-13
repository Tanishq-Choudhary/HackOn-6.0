"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { products, secondLifeProducts } from "@/data/products";
import ImageGallery from "@/components/product/ImageGallery";
import BuyBox from "@/components/product/BuyBox";
import ConfidenceCard from "@/components/product/ConfidenceCard";
import ReturnInsights from "@/components/product/ReturnInsights";
import VariantRescue from "@/components/product/VariantRescue";
import SecondLifeAlternative from "@/components/product/SecondLifeAlternative";
import ReturnSimulator from "@/components/product/ReturnSimulator";

function StarRatingLarge({ rating, count }: { rating: number; count: number }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-amz-star text-base" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-amz-star text-base" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-amz-star text-base" />);
    }
  }
  return (
    <div className="flex items-center gap-2">
      <div className="flex">{stars}</div>
      <span className="text-sm-amz text-amz-dark font-medium">{rating}</span>
      <span className="text-sm-amz text-amz-link hover:text-amz-link-hover cursor-pointer">
        {count.toLocaleString()} ratings
      </span>
    </div>
  );
}

const PRODUCT_HIGHLIGHTS: Record<string, string[]> = {
  "prod-001": [
    "42 hours total playtime with the case",
    "Beast Mode with ultra-low latency of 50ms",
    "ENx noise cancellation technology",
    "ASAP Charge: 10 min charge = 150 min playtime",
    "IPX4 water & sweat resistance",
  ],
  "prod-002": [
    "Regular fit, crew neck design",
    "Cotton blend fabric for comfort",
    "Short sleeve, casual wear",
    "Machine washable",
    "Available in multiple solid colours",
  ],
  "prod-003": [
    "10W LED with 3 brightness levels",
    "Flexible gooseneck for adjustable positioning",
    "USB charging port included",
    "Eye Care Technology reduces strain",
    "Ideal for study and work desks",
  ],
  "prod-004": [
    "Premium rayon fabric",
    "Floral print Anarkali design",
    "A-Line silhouette for flattering fit",
    "Perfect for festive and casual wear",
    "Full kurta set included",
  ],
  "prod-005": [
    "JBL Pro Sound with powerful bass",
    "Up to 12 hours of continuous playtime",
    "IP67 waterproof and dustproof",
    "PartyBoost connects multiple speakers",
    "Compact and portable design",
  ],
};

const PRODUCT_SPECS: Record<string, Record<string, string>> = {
  "prod-001": {
    "Brand": "boAt",
    "Connectivity": "Bluetooth 5.1",
    "Battery Life": "42 Hours (with case)",
    "Water Resistance": "IPX4",
    "Noise Control": "ENx Technology",
    "Weight": "4g (each earbud)",
  },
  "prod-002": {
    "Brand": "Allen Solly",
    "Material": "Cotton Blend",
    "Fit Type": "Regular Fit",
    "Neck Style": "Crew Neck",
    "Sleeve Type": "Short Sleeve",
    "Care": "Machine Wash",
  },
  "prod-003": {
    "Brand": "Wipro",
    "Wattage": "10W LED",
    "Brightness Levels": "3",
    "Power Source": "USB",
    "Special Feature": "Eye Care Technology",
    "Material": "ABS Plastic",
  },
  "prod-004": {
    "Brand": "Anouk",
    "Material": "Rayon",
    "Pattern": "Floral Print",
    "Style": "Anarkali",
    "Occasion": "Festive & Casual",
    "Set Contents": "Kurta + Dupatta",
  },
  "prod-005": {
    "Brand": "JBL",
    "Connectivity": "Bluetooth 5.1",
    "Battery Life": "12 Hours",
    "Water Resistance": "IP67",
    "Speaker Output": "30W",
    "Weight": "550g",
  },
};

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const [activeVariant, setActiveVariant] = useState("default");
  const [activeColor, setActiveColor] = useState("default");

  const product = products.find(p => p.id === productId) || secondLifeProducts.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-amz mx-auto px-4 py-10 text-center">
        <h1 className="text-2xl-amz font-bold text-amz-dark mb-4">Product not found</h1>
        <p className="text-base-amz text-[#565959] mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn-amz-yellow px-6 py-2">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const images = product.images || [product.image, product.image, product.image, product.image];
  const highlights = PRODUCT_HIGHLIGHTS[product.id] || [];
  const specs = PRODUCT_SPECS[product.id] || {};

  return (
    <div className="bg-white" id="product-detail-page">
      {/* Breadcrumb */}
      <div className="max-w-amz mx-auto px-4 pt-3 pb-2">
        <nav className="text-xs-amz text-[#565959]">
          <Link href="/" className="text-amz-link hover:text-amz-link-hover hover:underline">
            Home
          </Link>
          <span className="mx-1">›</span>
          <span className="text-amz-link hover:text-amz-link-hover cursor-pointer hover:underline">
            {product.category}
          </span>
          <span className="mx-1">›</span>
          <span className="text-[#565959] line-clamp-1 inline">
            {product.name.slice(0, 60)}...
          </span>
        </nav>
      </div>

      <div className="max-w-amz mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT: Image Gallery */}
          <div className="lg:col-span-5 xl:col-span-5">
            <div className="sticky top-20">
              <ImageGallery images={images} alt={product.name} />
            </div>
          </div>

          {/* CENTER: Product info & Specs */}
          <div className="lg:col-span-4 xl:col-span-4">
            <div>
              <h1 className="text-xl-amz text-[#0F1111] leading-snug" id="product-title">
                {product.name}
              </h1>

              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs-amz text-amz-link hover:text-amz-link-hover cursor-pointer">
                  Visit the {product.seller} Store
                </span>
              </div>

              {/* Rating */}
              <div className="mt-1">
                <StarRatingLarge rating={product.rating} count={product.reviewCount} />
              </div>
              
              {/* Project Insight: Confidence Card sitting natively under rating */}
              <ConfidenceCard productId={product.id} activeVariant={activeVariant} activeColor={activeColor} />
            </div>

            <hr className="border-[#E7E7E7] my-3" />

            {/* Price section (mobile only) */}
            <div className="lg:hidden mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-xxs text-[#565959]">₹</span>
                <span className="text-3xl-amz font-normal text-amz-dark">
                  {product.price.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Project Insight: Variant Rescue (Sits where size selector goes) */}
            <VariantRescue 
              productId={product.id} 
              category={product.category} 
              activeVariant={activeVariant} 
              setActiveVariant={setActiveVariant}
              activeColor={activeColor}
              setActiveColor={setActiveColor}
            />

            {/* Highlights */}
            {highlights.length > 0 && (
              <div className="mt-4">
                <h2 className="text-base-amz font-bold text-amz-dark mb-2">About this item</h2>
                <ul className="list-disc pl-5 space-y-1">
                  {highlights.map((h, i) => (
                    <li key={i} className="text-sm-amz text-[#0F1111] leading-snug">{h}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Project Insight: Return Insights (Expectations vs Reality + Histogram) */}
            <ReturnInsights productId={product.id} />

            {/* Technical Specifications */}
            {Object.keys(specs).length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#E7E7E7]" id="product-specs">
                <h2 className="text-base-amz font-bold text-amz-dark mb-3">Technical Details</h2>
                <div className="w-full">
                  <table className="w-full text-sm-amz">
                    <tbody>
                      {Object.entries(specs).map(([key, value], i) => (
                        <tr key={key} className={i % 2 === 0 ? "bg-[#F7F8F8]" : "bg-white"}>
                          <td className="font-bold text-[#565959] py-2 px-3 w-[140px] border border-[#E7E7E7]">
                            {key}
                          </td>
                          <td className="text-[#0F1111] py-2 px-3 border border-[#E7E7E7]">
                            {value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {/* Description */}
            {product.description && (
              <div className="mt-6 pt-5 border-t border-[#E7E7E7]">
                <h2 className="text-base-amz font-bold text-amz-dark mb-2">Product Description</h2>
                <p className="text-sm-amz text-[#0F1111]">{product.description}</p>
              </div>
            )}
          </div>

          {/* RIGHT: Buy Box */}
          <div className="lg:col-span-3 xl:col-span-3">
            <div className="sticky top-20">
              <BuyBox product={product} />
              
              {/* Project Insight: Second Life Alternative inline card */}
              <SecondLifeAlternative productId={product.id} />

              {/* Project Insight: Return Simulator */}
              <ReturnSimulator productId={product.id} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
