
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "../ui/button";
import { getLanguage } from "@/lib/get-language";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/server";
import type { Service } from "@/lib/types";
import { ServicesClient } from "./ServicesClient";

async function getServices() {
    if (!firestore) {
        return [];
    }
    try {
        const servicesSnapshot = await firestore.collection("services").get();
        const services = servicesSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Service[];
        return services;
    } catch (error) {
        console.error("Error fetching services:", error);
        return [];
    }
}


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
