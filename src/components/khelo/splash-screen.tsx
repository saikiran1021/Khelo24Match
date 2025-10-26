"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SplashScreenProps {
  images: { src: string; hint: string }[];
  onComplete: () => void;
}

export function SplashScreen({ images, onComplete }: SplashScreenProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (currentImageIndex >= images.length) {
      setExiting(true);
      const exitTimer = setTimeout(() => {
        onComplete();
      }, 500); // Match animation duration
      return () => clearTimeout(exitTimer);
    }

    const imageTimer = setTimeout(() => {
      setCurrentImageIndex((prev) => prev + 1);
    }, 3000); // 3 seconds per image

    return () => clearTimeout(imageTimer);
  }, [currentImageIndex, images.length, onComplete]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-500 ease-in-out",
        exiting ? "opacity-0" : "opacity-100"
      )}
    >
      <div className="relative w-full h-full">
        {images.map((image, index) => (
          <Image
            key={index}
            src={image.src}
            alt={`Splash screen image ${index + 1}`}
            data-ai-hint={image.hint}
            fill
            className={cn(
              "object-cover transition-opacity duration-1000 ease-in-out absolute inset-0",
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            )}
            priority={index === 0}
          />
        ))}
      </div>
       <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg animate-pulse">
              <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                Khelo24Match
              </span>
            </h1>
      </div>
    </div>
  );
}
