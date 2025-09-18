
"use client";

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
import { LanguageProvider } from '@/context/language-context';
import CookieBanner from '@/components/bobbyplast/CookieBanner';
import { firestore } from '@/lib/firebase/client';
import type { SiteSettings } from '@/lib/types';
import { getDoc, doc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import Footer from '@/components/bobbyplast/Footer';


export default function Home() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const settingsRef = doc(firestore, 'site_settings', 'config');
        const docSnap = await getDoc(settingsRef);
        if (docSnap.exists()) {
            setSettings(docSnap.data() as SiteSettings);
        }
      } catch (error) {
        console.error("Failed to fetch site settings:", error);
      }
    };
    fetchSettings();
  }, []);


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
          <Contact settings={settings} />
        </main>
        <Footer socialLinks={settings?.socialLinks || []} />
        <CookieBanner />
      </div>
    </LanguageProvider>
  );
}

