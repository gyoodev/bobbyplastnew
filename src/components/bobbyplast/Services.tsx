import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";

const services = [
  {
    id: "windows",
    title: "Windows",
    image: "service-windows",
    imageHint: "modern house windows",
    href: "#",
  },
  {
    id: "sliding-systems",
    title: "Sliding Systems",
    image: "service-sliding-systems",
    imageHint: "sliding glass doors",
    href: "#",
  },
];

const Services = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Highest-Class <span className="text-accent">Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide a wide range of plastic solutions, tailored for different needs and applications.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find(p => p.id === service.image);
            return (
              <Link href={service.href} key={service.id} className="group">
                <Card className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative h-96">
                    {serviceImage && (
                      <Image
                        src={serviceImage.imageUrl}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                        data-ai-hint={serviceImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-8">
                      <h3 className="text-3xl font-bold text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
