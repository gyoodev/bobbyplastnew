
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
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "BG" ? "EN" : "BG");
  };

  return (
    <Button variant={variant} size="sm" onClick={toggleLanguage} className={cn("w-12", className)}>
      {language === "BG" ? "EN" : "BG"}
    </Button>
  );
}

    