
"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import type { SiteSettings } from "@/lib/types";
import DevelopmentBanner from "./DevelopmentBanner";
import SystemMessageBanner from "./SystemMessageBanner";

export default function BannersWrapper() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);

    useEffect(() => {
        const fetchSettings = async () => {
            const settingsRef = doc(firestore, 'site_settings', 'config');
            const docSnap = await getDoc(settingsRef);
            if (docSnap.exists()) {
                setSettings(docSnap.data() as SiteSettings);
            }
        };
        fetchSettings();
    }, []);

    const showDevBanner = settings?.developmentMode;
    const showSystemBanner = settings?.systemMessageBanner?.enabled && (settings.systemMessageBanner.message_bg || settings.systemMessageBanner.message_en);

    if (!showDevBanner && !showSystemBanner) {
        return null;
    }

    return (
        <div className="bg-background flex flex-col sm:flex-row items-center justify-center w-full">
            {showDevBanner && <DevelopmentBanner />}
            {showSystemBanner && settings && <SystemMessageBanner bannerSetting={settings.systemMessageBanner} />}
        </div>
    );
}
