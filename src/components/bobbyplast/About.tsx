import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const About = () => {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="relative h-96 md:h-[600px] rounded-lg overflow-hidden">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Who Are We?</h2>
            <div className="w-16 h-1.5 bg-accent mb-6"></div>
            <p className="text-muted-foreground text-lg mb-4">
              With years of experience in the plastic industry, BobbyPlast has established itself as a leader in innovation and quality. Our mission is to provide cutting-edge plastic solutions that meet the diverse needs of our clients worldwide.
            </p>
            <p className="text-muted-foreground mb-8">
              We are committed to sustainability, utilizing advanced technologies and recycled materials to minimize our environmental impact. Our dedicated team of experts works tirelessly to ensure every product meets the highest standards of excellence.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="#">Corporate</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
