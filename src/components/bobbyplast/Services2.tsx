"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

const Services2 = () => {
  const { language } = useLanguage();
  const t = translations[language].services2;

  const services = [
    {
      id: "windows",
      title: t.windows.title,
      description: t.windows.description,
      image: "service-windows-2",
      imageHint: "window frame",
    },
    {
      id: "sliding-systems",
      title: t.slidingSystems.title,
      description: t.slidingSystems.description,
      image: "service-sliding-systems-2",
      imageHint: "sliding door cross-section",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto space-y-16">
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find(p => p.id === service.image);
            return (
              <div key={service.id} className="text-center">
                <div className="mb-6 flex justify-center">
                  {serviceImage && (
                    <Image
                      src={serviceImage.imageUrl}
                      alt={service.title}
                      width={400}
                      height={400}
                      className="object-contain"
                      data-ai-hint={serviceImage.imageHint}
                    />
                  )}
                </div>
                <h3 className="text-3xl font-semibold text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-lg text-muted-foreground">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services2;
