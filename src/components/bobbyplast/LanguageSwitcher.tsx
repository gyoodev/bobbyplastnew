"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import type { Language } from "@/lib/types";
import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function BulgariaFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="160" fill="#FFFFFF" />
      <rect y="160" width="640" height="160" fill="#00966E" />
      <rect y="320" width="640" height="160" fill="#D62612" />
    </svg>
  );
}

export function UKFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="480" fill="#012169" />
      <path d="M0 0l640 480M640 0L0 480" stroke="#FFF" strokeWidth="60" />
      <path d="M0 0l640 480M640 0L0 480" stroke="#C8102E" strokeWidth="36" />
      <path d="M320 0v480M0 240h640" stroke="#FFF" strokeWidth="100" />
      <path d="M320 0v480M0 240h640" stroke="#C8102E" strokeWidth="60" />
    </svg>
  );
}

export function NetherlandsFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="160" fill="#AE1C28" />
      <rect y="160" width="640" height="160" fill="#FFFFFF" />
      <rect y="320" width="640" height="160" fill="#21468B" />
    </svg>
  );
}

export const LANGUAGES: {
  code: Language;
  name: string;
  nativeName: string;
  flag: React.FC<{ className?: string }>;
}[] = [
  {
    code: 'BG',
    name: 'Bulgarian',
    nativeName: 'Български',
    flag: BulgariaFlag,
  },
  {
    code: 'EN',
    name: 'English',
    nativeName: 'English',
    flag: UKFlag,
  },
  {
    code: 'NL',
    name: 'Netherlands',
    nativeName: 'Nederlands',
    flag: NetherlandsFlag,
  },
];

interface LanguageSwitcherProps {
  className?: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  compact?: boolean;
}

export default function LanguageSwitcher({
  className,
  variant = 'ghost',
}: LanguageSwitcherProps) {
  const { language, setLanguage, isTranslating } = useLanguage();

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
  const CurrentFlag = currentLang.flag;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size="sm"
          className={cn(
            "relative inline-flex items-center gap-1.5 px-2.5 h-9 rounded-full border border-border/60 hover:bg-muted/70 transition-all font-semibold text-xs tracking-wider",
            className
          )}
          title={`Active Language: ${currentLang.nativeName} (${currentLang.code})`}
        >
          <span className="inline-flex shrink-0 w-4 h-3 rounded-[2px] overflow-hidden border border-black/20 shadow-2xs">
            <CurrentFlag className="w-full h-full object-cover" />
          </span>

          <span className="font-bold text-foreground text-xs uppercase">{currentLang.code}</span>

          {isTranslating ? (
            <Loader2 className="h-3 w-3 text-primary animate-spin" />
          ) : (
            <ChevronDown className="h-3 w-3 text-muted-foreground opacity-70" />
          )}

          {isTranslating && (
            <span
              className="absolute -top-1 -right-1 flex h-2.5 w-2.5"
              title="Real-time translation via MyMemory API in progress..."
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48 p-1.5 rounded-2xl shadow-xl border border-border/80 bg-popover/95 backdrop-blur-md">
        <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground border-b border-border/40 mb-1">
          Език / Language
        </div>

        {LANGUAGES.map((lang) => {
          const FlagComponent = lang.flag;
          const isSelected = language === lang.code;

          return (
            <DropdownMenuItem
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={cn(
                "flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors",
                isSelected
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-foreground hover:bg-muted"
              )}
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex shrink-0 w-4.5 h-3.5 rounded-[2px] overflow-hidden border border-black/20 shadow-2xs">
                  <FlagComponent className="w-full h-full object-cover" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold leading-none">{lang.nativeName}</span>
                  <span className="text-[10px] text-muted-foreground mt-0.5">{lang.name}</span>
                </div>
              </div>

              {isSelected && <Check className="h-3.5 w-3.5 text-primary shrink-0 ml-2" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}