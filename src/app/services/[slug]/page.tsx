
import { notFound } from 'next/navigation';
import ServicePageContent from '@/components/bobbyplast/ServicePageContent';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { Service } from '@/lib/types';
import Footer from '@/components/bobbyplast/Footer';


async function getService(slug: string): Promise<Service | null> {
    try {
        // In this app, the slug is the document ID
        const docRef = doc(firestore, "services", slug);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Service;
        }
        return null;
    } catch (error) {
        console.error("Error fetching service:", error);
        return null;
    }
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await getService(params.slug);
  if (!service) {
    return {
      title: 'Service Not Found'
    }
  }
  return {
    title: service.title_en,
    description: service.subtitle_en,
  }
}


export default async function ServicePage({ params }: { params: { slug: string } }) {
    const service = await getService(params.slug);
  
    if (!service) {
      notFound();
    }
    
    return (
       <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20">
                <ServicePageContent service={service} />
            </main>
            <Footer socialLinks={[]} />
       </div>
    )
}
