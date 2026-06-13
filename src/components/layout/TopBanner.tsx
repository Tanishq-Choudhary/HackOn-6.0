"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FiSearch, FiShoppingCart } from "react-icons/fi";

export default function TopBanner() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-amz-dark text-white sticky top-0 z-50">
      {/* Main nav bar */}
      <div className="flex items-center px-2 sm:px-4 py-1.5 gap-2 sm:gap-3 max-w-amz mx-auto">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 flex items-center py-1 px-2 border border-transparent hover:border-white rounded-sm" id="nav-logo">
          <div className="flex items-baseline gap-0.5">
            <span className="text-white text-xl font-bold tracking-tight">amazon</span>
            <span className="text-amz-orange text-[10px]">.in</span>
          </div>
        </Link>

        {/* Delivery location */}
        <div className="hidden md:flex items-end gap-1 py-1 px-2 border border-transparent hover:border-white rounded-sm cursor-pointer flex-shrink-0" id="nav-deliver">
          <HiOutlineLocationMarker className="text-white text-lg mb-0.5" />
          <div className="leading-tight">
            <span className="text-[#CCCCCC] text-xxs block">Deliver to</span>
            <span className="text-white text-sm-amz font-bold">India</span>
          </div>
        </div>

        {/* Search bar */}
        <div className="flex-1 flex items-stretch h-[40px] rounded-md overflow-hidden" id="nav-search">
          <select className="hidden sm:block bg-[#E6E6E6] text-amz-dark text-xs-amz px-2 border-r border-[#CDCDCD] rounded-l-md cursor-pointer focus:outline-none">
            <option>All</option>
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Home</option>
            <option>Books</option>
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Amazon.in"
            className="flex-1 px-3 text-base-amz text-amz-dark focus:outline-none min-w-0"
          />
          <button className="bg-amz-orange hover:bg-amz-orange-hover px-3 flex items-center rounded-r-md" aria-label="Search">
            <FiSearch className="text-amz-dark text-xl" />
          </button>
        </div>

        {/* Right side icons */}
        <div className="hidden sm:flex items-center gap-1">
          {/* Language */}
          <div className="flex items-center gap-1 py-1 px-2 border border-transparent hover:border-white rounded-sm cursor-pointer" id="nav-lang">
            <span className="text-sm">🇮🇳</span>
            <span className="text-sm-amz font-bold">EN</span>
          </div>

          {/* Account */}
          <Link href="/" className="py-1 px-2 border border-transparent hover:border-white rounded-sm hidden lg:block" id="nav-account">
            <span className="text-xxs text-[#CCCCCC] block leading-tight">Hello, Sign in</span>
            <span className="text-sm-amz font-bold text-white block leading-tight">Account & Lists</span>
          </Link>

          {/* Returns & Orders */}
          <Link href="/returns" className="py-1 px-2 border border-transparent hover:border-white rounded-sm hidden lg:block" id="nav-orders">
            <span className="text-xxs text-[#CCCCCC] block leading-tight">Returns</span>
            <span className="text-sm-amz font-bold text-white block leading-tight">& Orders</span>
          </Link>
        </div>

        {/* Cart */}
        <Link href="/" className="flex items-end py-1 px-2 border border-transparent hover:border-white rounded-sm relative" id="nav-cart">
          <div className="relative">
            <FiShoppingCart className="text-2xl text-white" />
            <span className="absolute -top-1 left-3 bg-amz-orange text-amz-dark text-xxs font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center">0</span>
          </div>
          <span className="text-sm-amz font-bold text-white ml-1 hidden sm:inline">Cart</span>
        </Link>
      </div>
    </header>
  );
}
