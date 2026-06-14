"use client";

import Image from "next/image";
import Link from "next/link";
import { categoryCards } from "@/data/categories";

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 max-w-amz mx-auto -mt-[80px] sm:-mt-[130px] md:-mt-[200px] lg:-mt-[340px] relative z-10" id="category-grid">
      {categoryCards.map((card) => (
        <div key={card.title} className="bg-white p-5" id={`cat-card-${card.title.replace(/\s+/g, "-").toLowerCase()}`}>
          <h3 className="text-xl-amz font-bold text-amz-dark mb-3">{card.title}</h3>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {card.items.map((item) => (
              <Link key={item.name} href={item.link} className="block group">
                <div className="relative w-full aspect-square bg-[#F7F7F7] rounded-sm overflow-hidden mb-1">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-1 group-hover:scale-105 transition-transform"
                    sizes="150px"
                  />
                </div>
                <span className="text-xxs text-[#565959] line-clamp-1">{item.name}</span>
              </Link>
            ))}
          </div>
          <Link href={card.seeMoreLink} className="text-sm-amz text-amz-link hover:text-amz-link-hover hover:underline">
            See more
          </Link>
        </div>
      ))}
    </div>
  );
}
