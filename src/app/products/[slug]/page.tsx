
import { notFound } from 'next/navigation';
import ProductPageContent from '@/components/bobbyplast/ProductPageContent';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import Footer from '@/components/bobbyplast/Footer';

async function getProduct(slug: string): Promise<Product | null> {
    try {
        // In this app, the slug is the document ID
        const docRef = doc(firestore, "products", slug);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Product;
        }
        return null;
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);
  if (!product) {
    return {
      title: 'Product Not Found'
    }
  }
  return {
    title: product.title_en,
  }
}


export default async function ProductPage({ params }: { params: { slug: string } }) {
    const product = await getProduct(params.slug);
  
    if (!product) {
      notFound();
    }
    
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20">
                <ProductPageContent product={product} />
            </main>
            <Footer socialLinks={[]} />
        </div>
    )
}
