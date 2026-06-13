"use client";

import Link from "next/link";
import { HiOutlineMenu } from "react-icons/hi";
import { subNavLinks } from "@/data/categories";

export default function SubNav() {
  return (
    <nav className="bg-amz-blue text-white text-sm-amz" id="sub-nav">
      <div className="flex items-center max-w-amz mx-auto overflow-x-auto scrollbar-hide">
        {subNavLinks.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className={`flex items-center gap-1 px-2.5 py-1.5 whitespace-nowrap border border-transparent hover:border-white rounded-sm transition-colors flex-shrink-0
              ${item.highlight ? "text-amz-orange font-bold" : "text-white"}`}
            id={`subnav-${item.label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
          >
            {item.icon === "menu" && <HiOutlineMenu className="text-xl mr-0.5" />}
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
