
import { getLanguage } from "@/lib/get-language";
import { translations } from "@/lib/data/translations";
import { getServices } from "@/lib/data/services";
import { ServicesClient } from "./ServicesClient";

const Services = async () => {
  const lang = getLanguage();
  const t = translations[lang].services;
  const services = await getServices();

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 services-title">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4"
            dangerouslySetInnerHTML={{ __html: t.title }}
           />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
        <ServicesClient services={services} />
      </div>
    </section>
  );
};

export default Services;
