"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data/products";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Products = () => {
  useGSAP(() => {
    gsap.fromTo(".product-card", 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".products-grid",
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none none"
        }
      }
    );
  }, []);

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Products</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 products-grid">
          {products.map((product) => {
            const productImage = PlaceHolderImages.find(p => p.id === product.image);
            return (
              <div key={product.id} className="product-card">
                <Card className="group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    {productImage && (
                       <Image
                        src={productImage.imageUrl}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        data-ai-hint={product.imageHint}
                      />
                    )}
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col justify-between">
                    <h3 className="text-xl font-bold text-primary mb-4">{product.title}</h3>
                    <Link href="#" className="flex items-center text-accent font-semibold group-hover:translate-x-1 transition-transform duration-300">
                      View More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
