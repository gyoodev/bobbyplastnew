"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { t: dt } = useLanguage();

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (consent !== "true") {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "true");
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className={cn(
        "fixed bottom-4 left-4 z-50 transition-transform duration-500 transform",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
    )}>
      <div className="bg-background border border-border shadow-2xl rounded-2xl p-6 max-w-sm">
        <p className="text-sm text-muted-foreground mb-4">
          {dt("Ние използваме бисквитки, за да подобрим вашето преживяване на нашия уебсайт.")}{" "}
          <Link href="/privacy" className="underline hover:text-primary">
            {dt("Научете повече")}
          </Link>
          .
        </p>
        <Button onClick={handleAccept} className="w-full rounded-xl font-bold">
          {dt("Приемам")}
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;
