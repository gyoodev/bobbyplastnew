
import { notFound } from 'next/navigation';
import ServicePageContent from '@/components/bobbyplast/ServicePageContent';
import { firestore } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import type { Service } from '@/lib/types';
import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';


async function getService(slug: string): Promise<Service | null> {
    try {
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


export default async function ServicePage({ params }: { params: { slug: string } }) {
    const service = await getService(params.slug);
  
    if (!service) {
      notFound();
    }
    
    return (
       <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <ServicePageContent service={service} />
            </main>
            <Footer socialLinks={[]} />
       </div>
    )
}
