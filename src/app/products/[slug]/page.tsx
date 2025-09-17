"use client";

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products } from '@/lib/data/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import Contact from '@/components/bobbyplast/Contact';
import { ArrowLeft } from 'lucide-react';
import { LanguageProvider, useLanguage } from '@/context/language-context';

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.title.EN.toLowerCase().replace(/\s+/g, '-'),
  }));
}

const getProductFromSlug = (slug: string) => {
  return products.find(
    (product) => product.title.EN.toLowerCase().replace(/\s+/g, '-') === slug
  );
};

const ProductPageContent = ({ params }: { params: { slug: string } }) => {
    const { language } = useLanguage();
    const product = getProductFromSlug(params.slug);
  
    if (!product) {
      notFound();
    }
  
    const productImage = PlaceHolderImages.find(p => p.id === product.image);
  
    return (
      <div className="flex flex-col min-h-screen">
      <Header />
      <main>
          <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
              <div className="mb-8">
              <Button asChild variant="outline">
                      <Link href="/" className="inline-flex items-center gap-2">
                          <ArrowLeft />
                          Back to Home
                      </Link>
                  </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-lg">
                  {productImage && (
                  <Image
                      src={productImage.imageUrl}
                      alt={product.title.EN}
                      fill
                      className="object-cover"
                      data-ai-hint={product.imageHint}
                  />
                  )}
              </div>
              <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{product.title[language]}</h1>
                  <div className="w-20 h-1.5 bg-accent mb-6"></div>
                  <p className="text-lg text-muted-foreground mb-4">
                  Detailed information about {product.title[language]}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, vitae aliquam nisl nunc vitae nisl.
                  </p>
                  <p className="text-muted-foreground">
                  Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Donec sed odio dui.
                  </p>
              </div>
              </div>
          </div>
          </section>
          <Contact />
      </main>
      <Footer />
      </div>
    );
  }

export default function ProductPage({ params }: { params: { slug: string } }) {
    return (
        <LanguageProvider>
            <ProductPageContent params={params} />
        </LanguageProvider>
    )
}
