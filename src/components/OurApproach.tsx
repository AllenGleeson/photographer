"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const images = [
  {
    src: "https://static.showit.co/800/ZkHAymDsUhgPvl2oKvjyPQ/shared/pitter0008.jpg",
    alt: "Detail shots of brides perfume and jewelry at san diego wedding venue",
  },
  {
    src: "https://static.showit.co/800/0WXvO0CTO5IzyNMwCJMOoQ/shared/chairo131.jpg",
    alt: "Family plays on beach for family photos in san diego",
  },
  {
    src: "https://static.showit.co/800/5Ef8XqgQziDlyalMILCu-w/shared/linn0680.jpg",
    alt: "Bride and groom dance on beach in san diego after wedding ceremony",
  },
  {
    src: "https://static.showit.co/800/QALk2gR7Hv7PbytvNjYpjQ/shared/11.jpg",
    alt: "Bride and groom hold hands next to ocean in southern california",
  },
];

export default function OurApproach() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Carousel */}
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
            {images.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentImage ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ))}
            {/* Dots indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImage
                      ? "bg-white w-8"
                      : "bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
              Our approach is all about connection
            </h2>
            <div className="space-y-6">
              <p className="text-xl text-gray-700 leading-relaxed">
                Letting the day unfold naturally, and capturing it in a way that
                feels true to who you are. Because at the heart of every great
                photo is a great connection.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                If you're a couple who thrives on adventure, laughs at the
                little things, and loves to enjoy the ride, we'd love to be
                there to document your story. Let's create images that will make
                you smile for years to come!
              </p>
            </div>
            <div className="w-24 h-0.5 bg-gray-900"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

