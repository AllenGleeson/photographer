"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const portfolioImages = [
  {
    src: "https://static.showit.co/400/uEtmEqg1mdqfUJXpew1qcw/shared/kowalski219.jpg",
    alt: "Couple walks along beach with their baby and dog for family portraits in san diego",
  },
  {
    src: "https://static.showit.co/400/GpHm3KkqIRz-VInoLts1AQ/shared/beachweddingphotos.jpg",
    alt: "Couple embraces on the beach for engagement photos in san diego",
  },
  {
    src: "https://static.showit.co/400/vkLfBR-E4MDwz-8Ra6oJ9w/shared/losangeleswedding.jpg",
    alt: "Bride and groom embrace at wedding venue in san diego",
  },
  {
    src: "https://static.showit.co/400/s0a3C3tkUDhaW_nXwB4GmA/shared/duran210.jpg",
    alt: "Couple embraces for engagement photos in san diego",
  },
];

export default function Portfolio() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % portfolioImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Take a peek into the stories we've had the honor of telling.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From the quiet, intimate exchanges to the wild bursts of laughter,
            these images are a celebration of love in its purest, most
            beautiful form.
          </p>
        </div>

        <div className="relative aspect-[4/3] max-w-4xl mx-auto rounded-lg overflow-hidden mb-8">
          {portfolioImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === currentImage ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 80vw"
              />
            </div>
          ))}
          {/* Dots indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {portfolioImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImage ? "bg-white w-8" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="w-32 h-0.5 bg-gray-900 mx-auto mb-6"></div>
          <Link
            href="/portfolio"
            className="inline-block text-sm font-medium text-gray-900 uppercase tracking-wide border-b border-gray-900 hover:opacity-70 transition-opacity"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}

