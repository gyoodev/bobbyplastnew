
"use client";

import { useLanguage } from "@/context/language-context";
import type { SiteSettings } from "@/lib/types";
import { Megaphone } from "lucide-react";

type SystemMessageBannerProps = {
    bannerSetting: SiteSettings['systemMessageBanner'];
}

export default function SystemMessageBanner({ bannerSetting }: SystemMessageBannerProps) {
    const { language } = useLanguage();
    const message = language === 'BG' ? bannerSetting.message_bg : bannerSetting.message_en;

    if (!message) return null;

    return (
        <div className="bg-primary text-primary-foreground p-2 text-center text-sm font-semibold flex items-center justify-center gap-2 w-full">
            <Megaphone className="h-4 w-4" />
            <span>{message}</span>
        </div>
    );
}
