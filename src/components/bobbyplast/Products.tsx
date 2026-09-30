"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data/products";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const ProductCard = ({ product }: { product: (typeof products)[0] }) => {
  const { language, t } = useLanguage();
  const [isSelected, setIsSelected] = useState(false);
  const productImage = PlaceHolderImages.find((p) => p.id === product.image);
  const title = language === 'BG' ? product.title.BG : (language === 'NL' ? t(product.title.BG) : (product.title.EN || t(product.title.BG)));
  const slug = product.title["EN"].toLowerCase().replace(/\s+/g, "-");

  return (
    <div
      className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer product-card transition-all duration-300 hover:shadow-2xl"
      onMouseEnter={() => setIsSelected(true)}
      onMouseLeave={() => setIsSelected(false)}
    >
      <Card className="overflow-hidden border-none">
        <div className="relative h-80">
          {productImage && (
            <Image
              src={productImage.imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              data-ai-hint={product.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

          {/* Default Title state */}
          <div
            className={`absolute bottom-0 left-0 p-6 text-white transition-all duration-300 ${
              isSelected ? "opacity-0 translate-y-2 pointer-events-none" : "opacity-100 translate-y-0"
            }`}
          >
            <h3 className="text-2xl font-bold">
              {title}
            </h3>
          </div>

          {/* Hover state overlay */}
          <div
            className={`absolute inset-0 p-6 bg-black/60 text-white flex flex-col justify-end transition-all duration-300 ${
              isSelected ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <h3 className="text-2xl font-bold mb-2">
              {title}
            </h3>
            <Button asChild variant="secondary" size="sm" className="rounded-xl w-fit">
              <Link href={`/products/${slug}`}>
                <span>{t("Научете повече")}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

const Products = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t("Нашите Продукти")}</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
