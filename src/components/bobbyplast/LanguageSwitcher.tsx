
"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps extends React.ComponentProps<typeof Button> {
    variant?: VariantProps<typeof buttonVariants>["variant"];
}


export default function LanguageSwitcher({ className, variant = 'ghost' }: LanguageSwitcherProps) {
  const { language, setLanguage, isTranslating } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "BG" ? "EN" : "BG");
  };

  return (
    <Button 
      variant={variant} 
      size="sm" 
      onClick={toggleLanguage} 
      className={cn("w-14 relative font-bold text-xs tracking-wider", className)}
      title={language === "BG" ? "Switch to English (Real-time dynamic translation)" : "Превключи на Български"}
    >
      <span>{language === "BG" ? "EN" : "BG"}</span>
      {isTranslating && (
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping absolute top-1.5 right-1.5" />
      )}
    </Button>
  );
}

    