
"use client";

import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

type AdminHeaderProps = {
  title: string;
};

export default function AdminHeader({ title }: AdminHeaderProps) {
    const { language } = useLanguage();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <SidebarTrigger className="sm:flex sm:-ml-2" />
      <h1 className="text-xl sm:text-2xl font-semibold">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <Button asChild variant="outline" size="sm">
            <Link href="/" target="_blank">
                {language === 'BG' ? 'Към сайта' : 'Back to Site'}
                <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </div>
    </header>
  );
}

    