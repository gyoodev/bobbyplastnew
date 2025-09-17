import { notFound } from 'next/navigation';
import { products } from '@/lib/data/products';
import { LanguageProvider } from '@/context/language-context';
import ProductPageContent from '@/components/bobbyplast/ProductPageContent';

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

export default function ProductPage({ params }: { params: { slug: string } }) {
    const product = getProductFromSlug(params.slug);
  
    if (!product) {
      notFound();
    }
    
    return (
        <LanguageProvider>
            <ProductPageContent product={product} />
        </LanguageProvider>
    )
}
