
"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "BG" ? "EN" : "BG");
  };

  return (
    <Button variant="ghost" size="sm" onClick={toggleLanguage} className="w-12">
      {language === "BG" ? "EN" : "BG"}
    </Button>
  );
}
