"use client";

import { useState } from "react";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FiCheck } from "react-icons/fi";
import { Product } from "@/data/products";

interface BuyBoxProps {
  product: Product;
}

export default function BuyBox({ product }: BuyBoxProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const inStock = true; // Demo: always in stock

  return (
    <div className="border border-[#DDD] rounded-lg p-4 bg-white" id="buy-box">
      {/* Price */}
      <div className="mb-3">
        <div className="flex items-baseline gap-1">
          <span className="text-xxs text-[#565959]">₹</span>
          <span className="text-3xl-amz font-normal text-amz-dark">
            {product.price.toLocaleString()}
          </span>
        </div>
        {product.originalPrice && (
          <div className="text-xs-amz text-[#565959] mt-0.5">
            M.R.P.: <span className="line-through">₹{product.originalPrice.toLocaleString()}</span>
            {product.dealPercent && (
              <span className="text-amz-red ml-1.5 font-medium">
                ({product.dealPercent}% off)
              </span>
            )}
          </div>
        )}
        <p className="text-xxs text-[#565959] mt-0.5">Inclusive of all taxes</p>
      </div>

      {/* Prime delivery */}
      {product.prime && (
        <div className="text-xs-amz mb-3">
          <span className="text-amz-link font-bold tracking-wider">prime</span>
          <span className="text-[#565959]"> FREE delivery </span>
          <span className="font-bold text-amz-dark">{product.deliveryDate}</span>
        </div>
      )}

      {/* Delivery to */}
      <div className="flex items-center gap-1 text-xs-amz text-amz-link mb-3 cursor-pointer hover:text-amz-link-hover">
        <HiOutlineLocationMarker className="text-sm" />
        <span>Deliver to India</span>
      </div>

      {/* Stock status */}
      <p className={`text-xl-amz mb-3 ${inStock ? "text-[#067D62]" : "text-amz-red"}`}>
        {inStock ? "In stock" : "Out of stock"}
      </p>

      {/* Seller */}
      <div className="text-xs-amz text-[#565959] mb-3">
        <span>Sold by </span>
        <span className="text-amz-link hover:text-amz-link-hover cursor-pointer">
          {product.seller}
        </span>
      </div>

      {/* Quantity */}
      <div className="mb-3">
        <label htmlFor="quantity-select" className="text-xs-amz text-[#0F1111]">Qty: </label>
        <select
          id="quantity-select"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="border border-[#DDD] rounded-lg bg-[#F0F2F2] text-xs-amz px-2 py-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amz-orange shadow-sm"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      {/* Add to cart */}
      <button
        onClick={handleAddToCart}
        className="btn-amz-yellow w-full py-2 rounded-full text-sm-amz font-medium mb-2 flex items-center justify-center gap-2"
        id="add-to-cart-btn"
      >
        {addedToCart ? (
          <>
            <FiCheck className="text-lg" />
            Added to Cart
          </>
        ) : (
          "Add to Cart"
        )}
      </button>

      {/* Buy now */}
      <button
        className="btn-amz-orange w-full py-2 rounded-full text-sm-amz font-medium"
        id="buy-now-btn"
      >
        Buy Now
      </button>

      {/* Secure payment */}
      <div className="mt-3 pt-3 border-t border-[#EEE]">
        <div className="grid grid-cols-3 gap-2 text-xxs text-[#565959]">
          <div className="text-center">
            <span className="block text-lg mb-0.5">🔒</span>
            Secure transaction
          </div>
          <div className="text-center">
            <span className="block text-lg mb-0.5">↩️</span>
            Easy returns
          </div>
          <div className="text-center">
            <span className="block text-lg mb-0.5">✅</span>
            Amazon Delivered
          </div>
        </div>
      </div>
    </div>
  );
}
