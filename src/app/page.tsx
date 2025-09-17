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

export default function Home() {
  return (
    <LanguageProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main>
          <Hero />
          <Services />
          <About />
          <Stats />
          <HomeProducts />
          <WhyUs />
          <Testimonials />
          <Blog />
          <Contact />
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </LanguageProvider>
  );
}

    