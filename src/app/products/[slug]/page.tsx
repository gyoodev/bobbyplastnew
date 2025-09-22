
import { notFound } from 'next/navigation';
import ProductPageContent from '@/components/bobbyplast/ProductPageContent';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';

// This function is commented out as we are moving to dynamic fetching on the client
// to simplify the build process and align with the rest of the site's data fetching strategy.
// export async function generateStaticParams() {
//   const productSnapshot = await getDocs(collection(firestore, "products"));
//   const products = productSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as Omit<Product, 'id'> }));
//   return products.map((product) => ({
//     slug: product.id,
//   }));
// }

async function getProduct(slug: string): Promise<Product | null> {
    try {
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


export default async function ProductPage({ params }: { params: { slug: string } }) {
    const product = await getProduct(params.slug);
  
    if (!product) {
      notFound();
    }
    
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
             <main className="flex-grow">
                <ProductPageContent product={product} />
            </main>
            <Footer socialLinks={[]} />
        </div>
    )
}
