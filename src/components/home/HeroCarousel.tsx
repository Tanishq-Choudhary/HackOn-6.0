"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { banners } from "@/data/categories";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  }, []);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative w-full overflow-hidden" id="hero-carousel">
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="w-full flex-shrink-0 relative">
            <div className="relative w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[600px] bg-amz-bg">
              <Image
                src={banner.image}
                alt={banner.alt}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-[120px] sm:h-[180px] md:h-[280px] lg:h-[380px] bg-gradient-to-t from-amz-bg to-transparent pointer-events-none" />

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="carousel-arrow left"
        aria-label="Previous slide"
        id="carousel-prev"
      >
        <FiChevronLeft />
      </button>
      <button
        onClick={next}
        className="carousel-arrow right"
        aria-label="Next slide"
        id="carousel-next"
      >
        <FiChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? "bg-white" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
