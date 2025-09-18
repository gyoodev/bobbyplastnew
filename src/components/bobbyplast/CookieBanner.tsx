"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].cookieBanner;

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (consent !== "true") {
      setIsVisible(true);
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
    <div className="fixed bottom-4 left-4 z-50">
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
