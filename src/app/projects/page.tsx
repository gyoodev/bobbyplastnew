import Header from '@/components/bobbyplast/Header';
import Footer from '@/components/bobbyplast/Footer';
import { LanguageProvider } from '@/context/language-context';
import { Card } from '@/components/ui/card';

export default function ProjectsPage() {
  return (
    <LanguageProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <section className="py-16 md:py-24 bg-secondary">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Нашите Проекти</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Разгледайте някои от нашите завършени проекти и се вдъхновете за вашия.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Placeholder for projects */}
                {[1, 2, 3, 4, 5, 6].map((i) => (
                   <Card key={i} className="h-64 flex items-center justify-center">
                    <p className="text-muted-foreground">Проект {i}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
