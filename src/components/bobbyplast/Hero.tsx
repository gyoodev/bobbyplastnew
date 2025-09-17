"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Hero = () => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[60vh] min-h-[500px] md:h-[70vh] lg:h-screen text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/40" />
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4">
              Високо качество дограма от OXPLAST
            </h1>
            <div className="mb-6">
                <span className="text-lg">Официален представител на </span>
                <span className="inline-block bg-red-600 text-white font-bold px-2 py-1">aluplast</span>
                <span className="text-lg"> за България</span>
            </div>
            <p className="text-lg md:text-xl mb-8">
              Изработка ПО ИНДИВИДУАЛЕН ПРОЕКТ на гарантирано добри цени
            </p>
            <div>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-200 text-lg font-bold px-8 py-6 rounded-none">
                <Link href="#">НАПРАВЕТЕ ЗАПИТВАНЕ</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
