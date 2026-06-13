"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex gap-4" id="product-image-gallery">
      {/* Thumbnail strip */}
      <div className="flex flex-col gap-1 w-[48px]">
        {images.map((img, i) => (
          <button
            key={i}
            onMouseEnter={() => setSelected(i)}
            onClick={() => setSelected(i)}
            className={`w-[48px] h-[48px] border rounded-sm overflow-hidden flex items-center justify-center p-0.5 transition-colors ${
              selected === i
                ? "border-amz-orange shadow-[0_0_0_1px_#FF9900]"
                : "border-[#DDD] hover:border-amz-orange"
            }`}
            aria-label={`View image ${i + 1}`}
          >
            <Image
              src={img}
              alt={`${alt} thumbnail ${i + 1}`}
              width={44}
              height={44}
              className="object-contain"
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="flex-1 bg-white flex items-center justify-center relative overflow-hidden border border-[#EEE] rounded-sm min-h-[300px] sm:min-h-[400px]">
        <Image
          src={images[selected]}
          alt={alt}
          width={500}
          height={500}
          className="object-contain max-h-[500px] w-auto hover:scale-110 transition-transform duration-300 cursor-crosshair"
          priority
        />
      </div>
    </div>
  );
}
