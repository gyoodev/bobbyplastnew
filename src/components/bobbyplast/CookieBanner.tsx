"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { cn } from "@/lib/utils";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].cookieBanner;

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (consent !== "true") {
      // Add a small delay to allow the page to render first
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

  return (
    <div className={cn(
        "fixed bottom-4 left-4 z-50 transition-opacity duration-500",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
    )}>
      <div className="bg-background border border-border shadow-2xl rounded-lg p-6 max-w-sm">
        <p className="text-sm text-muted-foreground mb-4">
          {t.message}{" "}
          <Link href="/privacy" className="underline hover:text-primary">
            {t.readMore}
          </Link>
          .
        </p>
        <Button onClick={handleAccept} className="w-full">
          {t.accept}
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;
