"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import Contact from '@/components/bobbyplast/Contact';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import type { Product } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

const ProductPageContent = ({ product }: { product: Product | null }) => {
    const { language } = useLanguage();
  
    if (!product) {
        return (
             <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow">
                    <section className="py-16 md:py-24 bg-secondary">
                        <div className="container mx-auto px-4">
                             <div className="mb-8">
                                <Skeleton className="h-10 w-40" />
                            </div>
                            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                <Skeleton className="h-96 md:h-[500px] w-full" />
                                <div className="space-y-4">
                                    <Skeleton className="h-12 w-2/3" />
                                    <Skeleton className="h-6 w-1/4" />
                                    <Skeleton className="h-5 w-full" />
                                    <Skeleton className="h-5 w-full" />
                                    <Skeleton className="h-5 w-4/5" />
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
                <Footer socialLinks={[]} />
            </div>
        )
    }

    const title = language === 'BG' ? product.title_bg : product.title_en;
    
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
                        {product.image_url && (
                        <Image
                            src={product.image_url}
                            alt={title}
                            fill
                            className="object-cover"
                            data-ai-hint={product.image_hint}
                        />
                        )}
                    </div>
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{title}</h1>
                        <div className="w-20 h-1.5 bg-accent mb-6"></div>
                        <p className="text-lg text-muted-foreground mb-4">
                        Detailed information about {title}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, vitae aliquam nisl nunc vitae nisl.
                        </p>
                        <p className="text-muted-foreground">
                        Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Donec sed odio dui.
                        </p>
                    </div>
                </div>
            </div>
          </section>
          <Contact settings={null} />
        </main>
        <Footer socialLinks={[]} />
      </div>
    );
  }

export default ProductPageContent;
