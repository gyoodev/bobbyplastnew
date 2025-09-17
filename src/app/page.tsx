import Header from '@/components/bobbyplast/Header';
import Hero from '@/components/bobbyplast/Hero';
import Services from '@/components/bobbyplast/Services';
import About from '@/components/bobbyplast/About';
import Stats from '@/components/bobbyplast/Stats';
import Products from '@/components/bobbyplast/Products';
import WhyUs from '@/components/bobbyplast/WhyUs';
import Testimonials from '@/components/bobbyplast/Testimonials';
import Blog from '@/components/bobbyplast/Blog';
import Contact from '@/components/bobbyplast/Contact';
import Footer from '@/components/bobbyplast/Footer';
import HomeProducts from '@/components/bobbyplast/HomeProducts';
import { LanguageProvider } from '@/context/language-context';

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
          <Products />
          <WhyUs />
          <HomeProducts />
          <Testimonials />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
