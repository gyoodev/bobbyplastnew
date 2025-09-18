
import Header from '@/components/bobbyplast/Header';
import Hero from '@/components/bobbyplast/Hero';
import Services from '@/components/bobbyplast/Services';
import About from '@/components/bobbyplast/About';
import Stats from '@/components/bobbyplast/Stats';
import HomeProducts from '@/components/bobbyplast/HomeProducts';
import WhyUs from '@/components/bobbyplast/WhyUs';
import Testimonials from '@/components/bobbyplast/Testimonials';
import Blog from '@/components/bobbyplast/Blog';
import Contact from '@/components/bobbyplast/Contact';
import Footer from '@/components/bobbyplast/Footer';
import { LanguageProvider } from '@/context/language-context';
import CookieBanner from '@/components/bobbyplast/CookieBanner';
import { firestore } from '@/lib/firebase/server';
import type { SiteSettings } from '@/lib/types';


async function getSiteSettings() {
    try {
        if (firestore) {
            const settingsRef = firestore.collection('site_settings').doc('config');
            const doc = await settingsRef.get();
            if (doc.exists) {
                return doc.data() as SiteSettings;
            }
        }
    } catch (error) {
        console.error("Failed to fetch site settings:", error);
    }
    return null;
}


export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <LanguageProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main>
          <Hero />
          <Services />
          <About settings={settings} />
          <Stats />
          <HomeProducts />
          <WhyUs />
          <Testimonials />
          <Blog />
          <Contact />
        </main>
        <Footer socialLinks={settings?.socialLinks || []} />
        <CookieBanner />
      </div>
    </LanguageProvider>
  );
}
